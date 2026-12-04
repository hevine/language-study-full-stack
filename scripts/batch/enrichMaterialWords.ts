/**
 * 教材生词补释义批处理（materials enrich 的离线版，逻辑与 /materials/:id/enrich 一致）。
 *
 * 为什么单独做脚本：教材按 user_id 隔离，韩语教材归属登录用户，HTTP 端点只能按当前登录用户
 * 逐个点；脚本用 runAsUser(owner) 一次跑完全部教材，并复用同一套提示与宽容解析。
 *
 *   npx tsx scripts/batch/enrichMaterialWords.ts --dry
 *   npx tsx scripts/batch/enrichMaterialWords.ts                 # 全部教材、全部待补词
 *   npx tsx scripts/batch/enrichMaterialWords.ts --material <id> --limit 60
 */
import { closeDb, db } from '../../server/src/db';
import { runAsUser } from '../../server/src/auth/requestScope';
import {
  listMaterialWords,
  updateMaterialWordMeanings,
} from '../../server/src/repositories/materials';
import { chatJson, resolveLlmConfig } from '../../server/src/services/llm';
import { providerForBaseUrl } from '../../server/src/content/llmProviders';
import { z } from 'zod';

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}
const flag = (name: string): boolean => process.argv.includes(`--${name}`);

const dry = flag('dry');
const onlyMaterial = arg('material');
const limit = Number(arg('limit') ?? 0) || Infinity;
const BATCH = 30;
const MAX_TOKENS = 3200;

const EnrichItem = z.object({
  term: z.string().min(1),
  meaning: z.string().min(1),
  pos: z.string().optional().default(''),
  reading: z.string().optional().default(''),
});

const pickText = (record: Record<string, unknown>, keys: string[]): string => {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
};

const lenientArray = {
  safeParse(value: unknown) {
    let list: unknown[] = [];
    if (Array.isArray(value)) {
      list = value;
    } else if (value && typeof value === 'object') {
      const record = value as Record<string, unknown>;
      const nested = Object.values(record).find((item) => Array.isArray(item)) as unknown[] | undefined;
      list =
        nested ??
        Object.entries(record).map(([key, item]) =>
          item && typeof item === 'object' ? { term: key, ...(item as Record<string, unknown>) } : item,
        );
    }
    const parsed: z.infer<typeof EnrichItem>[] = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const record = item as Record<string, unknown>;
      const candidate = EnrichItem.safeParse({
        term: pickText(record, ['term', 'word', 'headword', '原词']),
        meaning: pickText(record, ['meaning', 'zh', 'cn', 'definition', 'translation', '释义']),
        pos: pickText(record, ['pos', 'partOfSpeech', 'type']),
        reading: pickText(record, ['reading', 'ipa', 'phonetic', 'kana']),
      });
      if (candidate.success) parsed.push(candidate.data);
    }
    return { success: parsed.length > 0, data: parsed, error: { issues: [] } };
  },
};

interface MaterialRow {
  id: string;
  title: string;
  language: 'en' | 'ja' | 'ko';
  user_id: string;
}

async function main(): Promise<void> {
  const materials = db
    .prepare('SELECT id, title, language, user_id FROM materials ORDER BY language, title')
    .all() as MaterialRow[];

  let totalPending = 0;
  let totalUpdated = 0;
  let totalFailedBatch = 0;
  let totalTokens = 0;

  for (const material of materials) {
    if (onlyMaterial && material.id !== onlyMaterial) continue;
    const pending = runAsUser(material.user_id, () =>
      listMaterialWords(material.id, { limit: 2000 }).filter((word) => !word.meaning || !word.meaning.trim()),
    );
    const todo = pending.slice(0, limit === Infinity ? pending.length : limit);
    totalPending += todo.length;
    console.log(`\n== ${material.title}（${material.language} · ${material.user_id}）待补 ${todo.length} 词`);
    if (todo.length === 0) continue;
    if (dry) continue;

    const languageLabel = material.language === 'ja' ? '日语' : material.language === 'ko' ? '韩语' : '英语';
    const allowed = new Map(todo.map((word) => [word.term.toLowerCase(), word.term]));

    for (let offset = 0; offset < todo.length; offset += BATCH) {
      const batch = todo.slice(offset, offset + BATCH);
      const { config } = resolveLlmConfig();
      if (!config) throw new Error('没有可用的模型线路');
      const label = `${providerForBaseUrl(config.baseUrl)?.name ?? '自定义'} ${config.usedModel ?? config.model}`;
      const prompt = `你在为${languageLabel}学习者整理一本教材的生词表。
为下面每个词给出中文释义（简洁，最多 20 字）、词性（n./v./adj./副/名 等）、读音（英语给国际音标；日语给假名；韩语给罗马字）。
只输出一个 JSON 对象：{"items":[{"term":"原词","meaning":"…","pos":"…","reading":"…"}, ...]}
items 必须包含全部 ${batch.length} 个词、顺序与下面一致；不要 markdown 围栏、不要任何解释。

词表：
${batch.map((word, index) => `${index + 1}. ${word.term}`).join('\n')}`;

      try {
        const items = await chatJson(config, [{ role: 'user', content: prompt }], lenientArray, {
          temperature: 0.3,
          maxTokens: MAX_TOKENS,
          retries: 1,
        });
        const collected: Array<{ term: string; meaning: string; pos: string; reading: string }> = [];
        // 只认清单里确实待补的词，且按小写归位——模型偶尔会自作主张多给或改写词形
        items.forEach((item) => {
          const term = allowed.get(item.term.trim().toLowerCase());
          if (term) collected.push({ ...item, term });
        });
        const updated = collected.length > 0
          ? runAsUser(material.user_id, () => updateMaterialWordMeanings(material.id, collected))
          : 0;
        totalUpdated += updated;
        const usage = config.usage ?? { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
        totalTokens += usage.totalTokens;
        console.log(
          `  [${Math.min(offset + BATCH, todo.length)}/${todo.length}] ${label} · +${usage.totalTokens} tok（Σ${totalTokens}）· 落库 ${updated}/${batch.length}`,
        );
      } catch (error) {
        totalFailedBatch += 1;
        console.warn(`  [${offset + 1}-${offset + batch.length}] 失败：${(error as Error).message.slice(0, 120)}`);
      }
    }
  }

  closeDb();
  console.log(`\n==== 汇总 ====`);
  console.log(`待补 ${totalPending} · 已落库 ${totalUpdated} · 失败批 ${totalFailedBatch} · 累计 ${totalTokens} tok${dry ? '（dry-run 未调模型）' : ''}`);
}

await main();
