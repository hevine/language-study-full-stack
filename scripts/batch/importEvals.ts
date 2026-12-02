/**
 * 离线数据 C1-2：把生成的学习者输入写进各场景的 evals/batch.jsonl。
 *
 * 这里的取舍值得写下来：
 *   · 显式判据只留「必须路由到本场景」，因为这是唯一一条与内核版本无关的硬约束；
 *   · tools / verifyPass 一律不写 —— 模型猜的编排顺序和真实链路对不上，写了只会制造红灯，
 *     而红灯一多，评测就被无视了，这比没有评测更糟；
 *   · 落盘前先用真实内核（假模型）跑一遍自校准：
 *       产出 run 且路由正确 → 收进金标；
 *       触发了反问（clarify）→ 不收，进「路由器缺口清单」——这说明学员的真实说法没被
 *                              场景 examples 覆盖，是要去补 match.examples 的活，不是用例的错；
 *       报错 / 无 run → 记录原因后丢弃。
 *
 *   npx tsx scripts/batch/importEvals.ts --file scripts/batch/out/evals-result.jsonl --dry
 */
import fs from 'node:fs';
import path from 'node:path';
import { runAgent, type AgentEvent } from '../../server/src/agent/core';
import { buildRuntime } from '../../server/src/agent/evals/harness';
import { loadScenePacks } from '../../server/src/agent/scenes/loader';
import type { AgentRun } from '../../server/src/agent/protocols';

function arg(name: string, fallback = ''): string {
  const inline = process.argv.find((item) => item.startsWith(`--${name}=`));
  if (inline) return inline.slice(name.length + 3);
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const file = arg('file');
const dry = process.argv.includes('--dry');
if (!file || !fs.existsSync(file)) throw new Error(`找不到结果文件：${file}`);

interface Case {
  lang?: string;
  mode?: string;
  query?: string;
  text?: string;
  helpLevel?: string;
  note?: string;
}

interface Row {
  id: string;
  ok: boolean;
  value?: { cases?: Case[] };
  meta?: { scene?: string; lang?: string; maxItems?: number; helpDefault?: string };
}

const rows: Row[] = fs.readFileSync(file, 'utf8').split('\n').filter((line) => line.trim())
  .map((line) => { try { return JSON.parse(line) as Row; } catch { return { id: '?', ok: false }; } });

const scenes = new Map(loadScenePacks().map((scene) => [scene.id, scene]));
const MODES = new Set(['ask', 'craft', 'coach']);
const LEVELS = new Set(['L0', 'L1', 'L2', 'L3']);
const LANGS = new Set(['en', 'ja', 'ko']);

function norm(value: string): string {
  return value.replace(/[\s\p{P}\p{S}]/gu, '').toLowerCase();
}

const perScene = new Map<string, string[]>();
const added: Array<{ scene: string; id: string; lang: string; query: string }> = [];
const gaps: Array<{ scene: string; lang: string; query: string }> = [];
const rejects: string[] = [];

for (const row of rows) {
  const sceneId = row.meta?.scene ?? '';
  const scene = scenes.get(sceneId);
  if (!row.ok || !row.value?.cases || !scene) { rejects.push(`${row.id}: 无产物或场景不存在`); continue; }

  const dir = path.join(process.cwd(), 'server', 'src', 'agent', 'scenes', sceneId, 'evals');
  const known = new Set<string>();
  const coreFile = path.join(dir, 'core.jsonl');
  if (fs.existsSync(coreFile)) {
    for (const line of fs.readFileSync(coreFile, 'utf8').split('\n')) {
      if (!line.trim()) continue;
      try {
        const item = JSON.parse(line) as { input?: { query?: string; text?: string } };
        known.add(norm(`${item.input?.query ?? ''}${item.input?.text ?? ''}`));
      } catch { /* 老文件坏行忽略 */ }
    }
  }
  const bucket = perScene.get(sceneId) ?? [];
  for (const item of bucket) known.add(norm(item));

  const fallbackLang = row.meta?.lang && LANGS.has(row.meta.lang) ? row.meta.lang : 'en';
  for (const item of row.value.cases) {
    const query = String(item.query ?? '').trim();
    const text = String(item.text ?? '').trim();
    if (!query && !text) { rejects.push(`${row.id}: 空输入`); continue; }
    if (query.length > 300 || text.length > 1200) { rejects.push(`${row.id}: 输入过长`); continue; }
    const key = norm(`${query}${text}`);
    if (known.has(key)) { rejects.push(`${row.id}: 与已有用例重复`); continue; }

    const lang = LANGS.has(String(item.lang)) ? String(item.lang) : fallbackLang;
    const input = {
      lang: lang as 'en' | 'ja' | 'ko',
      mode: (MODES.has(String(item.mode)) ? item.mode : scene.modes[0] ?? 'craft') as 'ask' | 'craft' | 'coach',
      query,
      text,
      helpLevel: (LEVELS.has(String(item.helpLevel)) ? item.helpLevel : scene.helpDefault) as 'L0' | 'L1' | 'L2' | 'L3',
    };

    // 自校准：用真实内核 + 假模型跑一遍，没跑通的不落盘
    let run: AgentRun | null = null;
    let clarified = false;
    let failed = '';
    try {
      for await (const event of runAgent({ ...input, userId: 'eval' }, buildRuntime(input.lang)) as AsyncIterable<AgentEvent>) {
        if (event.type === 'done') run = event.run;
        if (event.type === 'clarify') clarified = true;
        if (event.type === 'error') failed = event.message;
      }
    } catch (error) {
      failed = (error as Error).message;
    }

    if (run && run.scene.startsWith(sceneId)) {
      known.add(key);
      const id = `${sceneId}-b${bucket.length + 1}`;
      bucket.push(JSON.stringify({
        id,
        note: String(item.note ?? '').slice(0, 200) || `批量生成：${scene.title}`,
        input,
        // 只断言路由：maxItems 依赖 annotated-diff 产物，讲解类场景天然没有
        expect: { scene: sceneId },
      }));
      added.push({ scene: sceneId, id, lang, query: query.slice(0, 30) });
    } else if (clarified) {
      gaps.push({ scene: sceneId, lang, query: `${query}${text ? ` ｜ ${text.slice(0, 40)}…` : ''}` });
    } else if (failed) {
      rejects.push(`${row.id}: ${failed.slice(0, 60)}`);
    } else {
      rejects.push(`${row.id}: 无 run（场景 ${run?.scene ?? '?'}）`);
    }
  }
  perScene.set(sceneId, bucket);
}

console.log(`用例新增 ${added.length} 条 · 路由缺口 ${gaps.length} 条 · 丢弃 ${rejects.length} 条`);
const byScene: Record<string, number> = {};
for (const item of added) byScene[item.scene] = (byScene[item.scene] ?? 0) + 1;
console.log(`按场景：${Object.entries(byScene).map(([k, v]) => `${k} +${v}`).join(' · ') || '（无）'}`);
for (const item of added.slice(0, 3)) console.log(`  ✓ [${item.scene}/${item.lang}] ${item.query}`);

if (rejects.length) {
  const byReason: Record<string, number> = {};
  for (const item of rejects) {
    const reason = item.split(': ').slice(1).join(': ') || item;
    byReason[reason] = (byReason[reason] ?? 0) + 1;
  }
  console.log(`丢弃原因：${Object.entries(byReason).slice(0, 5).map(([k, v]) => `${k}×${v}`).join(' · ')}`);
}

if (dry) { console.log('--dry：未写文件'); process.exit(0); }

for (const [sceneId, lines] of perScene) {
  if (!lines.length) continue;
  const dir = path.join(process.cwd(), 'server', 'src', 'agent', 'scenes', sceneId, 'evals');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'batch.jsonl'), `${lines.join('\n')}\n`, 'utf8');
  console.log(`写入 ${path.relative(process.cwd(), path.join(dir, 'batch.jsonl'))}：${lines.length} 条`);
}

if (gaps.length) {
  const outDir = path.resolve(process.cwd(), 'scripts', 'batch', 'out');
  fs.mkdirSync(outDir, { recursive: true });
  const md = [
    '# 路由器缺口：真实说法没能落到任何场景',
    '',
    `共 ${gaps.length} 条。这些输入在内核里触发了「反问」（clarify），说明场景的 match.examples 里`,
    '没有相近的说法。补法：把下面每条的代表句加进对应 scene.json 的 match.examples，再重跑',
    '`npm run check:agent` 与 `scripts/batch/importEvals.ts` 复验。',
    '',
    '| 场景 | 语种 | 学员说法 |',
    '| --- | --- | --- |',
    ...gaps.map((gap) => `| ${gap.scene} | ${gap.lang} | ${gap.query.replace(/\|/g, '\\|')} |`),
  ].join('\n');
  fs.writeFileSync(path.join(outDir, 'router-gaps.md'), `${md}\n`, 'utf8');
  console.log(`路由缺口清单：scripts/batch/out/router-gaps.md`);
}
