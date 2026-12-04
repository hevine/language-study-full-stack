/**
 * B-003：通用批跑器——把「任务清单 JSONL」批量交给池调度执行，产出「结果 JSONL」。
 *
 * 行协议与 buildQuestionTasks / importQuestions 对齐：
 *   任务行 {id, system, user, meta?, maxTokens?, temperature?}
 *   结果行 {id, ok, value?, meta?, error?}
 * 领域校验不在这层（import 脚本自己把关），这里只负责：调度、并发限流、
 * 断点续跑（已有 ok 结果的任务自动跳过）、失败记账（ok:false 行落盘不中断）、token 台账。
 *
 *   npx tsx scripts/batch/runTasks.ts --tasks scripts/batch/out/questions-tasks-en.jsonl
 *   npx tsx scripts/batch/runTasks.ts --tasks ... --concurrency 3 --limit 10 --max-tokens 1200
 *   中断后重跑同一命令即续跑；结果文件默认把 -tasks- 换成 -result-。
 */
import fs from 'node:fs';
import path from 'node:path';
import { closeDb } from '../../server/src/db';
import { chatJson, resolveLlmConfig } from '../../server/src/services/llm';
import { providerForBaseUrl } from '../../server/src/content/llmProviders';

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

const tasksFile = arg('tasks');
if (!tasksFile || !fs.existsSync(tasksFile)) {
  console.error('用法：npx tsx scripts/batch/runTasks.ts --tasks <tasks.jsonl> [--out <result.jsonl>] [--concurrency 2] [--limit N] [--max-tokens 2000] [--temperature 0.4] [--delay 0]');
  process.exit(1);
}
const outFile = arg('out') ?? (tasksFile.includes('-tasks-') ? tasksFile.replace('-tasks-', '-result-') : tasksFile.replace(/\.jsonl$/, '.result.jsonl'));
const concurrency = Math.max(1, Math.min(Number(arg('concurrency') ?? 2) || 2, 6));
const limit = Number(arg('limit') ?? 0) || Infinity;
const defaultMaxTokens = Number(arg('max-tokens') ?? 2000) || 2000;
const defaultTemperature = Number(arg('temperature') ?? 0.4);
const delayMs = Number(arg('delay') ?? 0) || 0;

interface TaskRow {
  id: string;
  system: string;
  user: string;
  maxTokens?: number;
  temperature?: number;
  meta?: Record<string, unknown>;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** 结果文件里已 ok 的任务不再重跑（断点续跑的关键；ok:false 行视为未完成会重试） */
function doneIds(): Set<string> {
  const ids = new Set<string>();
  if (!fs.existsSync(outFile)) return ids;
  for (const line of fs.readFileSync(outFile, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try {
      const row = JSON.parse(line) as { id?: string; ok?: boolean };
      if (row.id && row.ok) ids.add(row.id);
    } catch { /* 半行忽略 */ }
  }
  return ids;
}

/** 模型输出不干净时的抢救器：截取首段 {...} / [...] 再解析 */
function salvageJson(text: string): unknown | null {
  const start = text.search(/[{[]/);
  if (start < 0) return null;
  const close = text[start] === '{' ? '}' : ']';
  const end = text.lastIndexOf(close);
  if (end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

// 宽松解析器：任何 JSON 对象/数组都算成功，领域字段由 import 脚本校验
const AnyJson = {
  safeParse: (value: unknown) =>
    value !== null && typeof value === 'object'
      ? { success: true as const, data: value }
      : { success: false as const, error: { issues: [{ path: [] as string[], message: '返回不是 JSON 对象' }] } },
};

async function main(): Promise<void> {
  const all = fs
    .readFileSync(tasksFile!, 'utf8')
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => {
      try {
        return JSON.parse(line) as TaskRow;
      } catch {
        return null;
      }
    })
    .filter((row): row is TaskRow => Boolean(row?.id));

  const done = doneIds();
  const pending = all.filter((task) => !done.has(task.id)).slice(0, limit === Infinity ? all.length : limit);
  console.log(
    `任务 ${all.length} 条 · 已完成跳过 ${all.length - all.filter((t) => !done.has(t.id)).length} · 本次待跑 ${pending.length} · 并发 ${concurrency}`,
  );
  console.log(`结果文件：${outFile}`);
  if (pending.length === 0) {
    closeDb();
    return;
  }

  const startedAt = Date.now();
  let okCount = 0;
  let failCount = 0;
  let runningTokens = 0;
  let cursor = 0;
  const append = (row: { id: string; ok: boolean; value?: unknown; meta?: Record<string, unknown>; error?: string }) =>
    fs.appendFileSync(outFile, `${JSON.stringify(row)}\n`, 'utf8');

  const runOne = async (task: TaskRow): Promise<void> => {
    // 线路短暂进入冷却（429/换线空窗）时不要直接记账失败，等一下再试，避免一次抖动打残整批
    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        const { config } = resolveLlmConfig();
        if (!config) throw new Error('没有可用的模型线路');
        const label = `${providerForBaseUrl(config.baseUrl)?.name ?? '自定义'} ${config.usedModel ?? config.model}`;
        const value = await chatJson(
          config,
          [
            { role: 'system', content: task.system },
            { role: 'user', content: task.user },
          ],
          AnyJson,
          {
            temperature: task.temperature ?? defaultTemperature,
            maxTokens: task.maxTokens ?? defaultMaxTokens,
            retries: 1,
            tolerant: salvageJson,
          },
        );
        append({ id: task.id, ok: true, value, meta: task.meta });
        okCount += 1;
        const usage = config.usage ?? { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
        runningTokens += usage.totalTokens;
        console.log(
          `[${String(okCount + failCount).padStart(4)}/${pending.length}] ok ${task.id} · ${label} · ` +
            `+${usage.totalTokens} tok（Σ${runningTokens}）`,
        );
        return;
      } catch (error) {
        const message = (error as Error).message;
        if (message.includes('没有可用的模型线路') && attempt < maxAttempts) {
          console.warn(`线路暂不可用，${attempt * 10}s 后重试 ${task.id}（第 ${attempt}/${maxAttempts} 次）`);
          await sleep(attempt * 10_000);
          continue;
        }
        append({ id: task.id, ok: false, meta: task.meta, error: message.slice(0, 300) });
        failCount += 1;
        console.warn(`[${String(okCount + failCount).padStart(4)}/${pending.length}] 失败 ${task.id} · ${message.slice(0, 120)}`);
        return;
      }
    }
  };

  const worker = async () => {
    while (cursor < pending.length) {
      const task = pending[cursor];
      cursor += 1;
      await runOne(task);
      if (delayMs > 0 && cursor < pending.length) await sleep(delayMs);
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, worker));
  } catch (error) {
    console.error(`\n批跑中止：${(error as Error).message}`);
    console.error('已写入的结果保留，排除故障后重跑同一命令即可续跑。');
    closeDb();
    process.exit(1);
  }

  closeDb();
  const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
  console.log(`\n==== 汇总 ====`);
  console.log(`成功 ${okCount} · 失败 ${failCount} · 耗时 ~${minutes}min · 结果 ${outFile}`);
  if (failCount > 0) console.log('提示：失败行已记账（ok:false），重跑本命令只补失败与未跑的部分。');
  console.log('下一步：用对应 import 脚本做领域校验与入库（如 importQuestions.ts）。');
}

await main();
