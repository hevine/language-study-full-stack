/**
 * B-001：长难句译文预生成（额度燃烧任务——优先消耗 2026-12-05 到期的智谱资源包）。
 *
 * 背景：教材路径的语法任务卡只有原句（tasks.ts 里 translation 写死 null），线上首次打开
 * 才按需调 annotateSentences 逐批标注（内容哈希永久缓存进 ai_gen_runs）。本脚本把全部
 * 教材单元「每单元最长 6 句」提前批量标注，之后学员打开任务页直接缓存命中秒开、0 token。
 *
 * 一致性硬规则：cacheKey 是「整批句子 join('\n') 的 SHA256」——批次必须与线上完全一致，
 * 所以这里直接调用线上的 materialSentences()（每单元按长度降序取前 6），
 * 不重写任何切句逻辑；标注也直接走 annotateSentences()（缓存命中/落库/部分失败语义同线上）。
 *
 *   npx tsx scripts/batch/pregenSentenceNotes.ts --dry            # 只列批次与预估，不调模型
 *   npx tsx scripts/batch/pregenSentenceNotes.ts                  # 三语全量（约 418 批）
 *   npx tsx scripts/batch/pregenSentenceNotes.ts --lang ko        # 单语种
 *   npx tsx scripts/batch/pregenSentenceNotes.ts --lang ja --limit 3   # 小样冒烟
 *   npx tsx scripts/batch/pregenSentenceNotes.ts --concurrency 2  # 并发（默认 2）
 */
import fs from 'node:fs';
import { annotateSentences } from '../../server/src/services/sentenceNotes';
import { materialSentences, type MaterialContext } from '../../server/src/services/materialContent';
import { listMaterials, listUnits } from '../../server/src/repositories/materials';
import { runAsUser } from '../../server/src/auth/requestScope';
import { closeDb, db } from '../../server/src/db';
import type { Language } from '../../server/src/domain/language';

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}
const flag = (name: string): boolean => process.argv.includes(`--${name}`);

const dry = flag('dry');
const onlyLang = arg('lang') as Language | undefined;
const titleFilter = arg('material');
const limit = Number(arg('limit') ?? 0) || Infinity;
const concurrency = Math.max(1, Math.min(Number(arg('concurrency') ?? 2) || 2, 4));
const languages: Language[] = onlyLang ? [onlyLang] : ['en', 'ja', 'ko'];

interface Batch {
  /** 教材归属用户：缓存写 ai_gen_runs 按 user_id 隔离，必须与线上打开任务页的用户一致 */
  userId: string;
  language: Language;
  label: string;
  sentences: string[];
}

// ---- 组批：与线上语法任务卡完全同源 -----------------------------------------

function buildBatches(): Batch[] {
  const batches: Batch[] = [];
  const owners = db.prepare('SELECT DISTINCT user_id FROM materials WHERE language = ?');
  for (const language of languages) {
    const ownerIds = (owners.all(language) as Array<{ user_id: string }>).map((row) => row.user_id);
    for (const userId of ownerIds) {
      // runAsUser：教材按账号隔离，ko 等登录用户的教材要以归属者身份列出并写缓存
      const materials = runAsUser(userId, () => listMaterials(language));
      for (let m = 0; m < materials.length; m += 1) {
        const material = materials[m];
        const units = listUnits(material.id);
        for (const unit of units) {
          const ctx: MaterialContext = {
            material,
            unit,
            unitCount: units.length,
            levelName: material.level ?? '未分级',
            bookIndex: m,
            bookCount: materials.length,
          };
          const sentences = materialSentences(ctx, language);
          if (sentences.length > 0 && (!titleFilter || material.title.includes(titleFilter))) {
            batches.push({ userId, language, label: `${material.title} · u${unit.idx + 1}`, sentences });
          }
        }
      }
    }
  }
  return batches.slice(0, limit === Infinity ? batches.length : limit);
}

// ---- 统计 -------------------------------------------------------------------

const tokensAt = (): number =>
  (db.prepare("SELECT COALESCE(SUM(total_tokens),0) AS t FROM ai_gen_runs WHERE kind='sentence-notes'").get() as {
    t: number;
  }).t;

async function main(): Promise<void> {
  const batches = buildBatches();
  const byLang = batches.reduce<Record<string, { units: number; sentences: number }>>((acc, b) => {
    const entry = acc[b.language] ?? { units: 0, sentences: 0 };
    entry.units += 1;
    entry.sentences += b.sentences.length;
    acc[b.language] = entry;
    return acc;
  }, {});
  const avgTokens =
    (db.prepare(
      "SELECT COALESCE(AVG(total_tokens),0) AS a FROM ai_gen_runs WHERE kind='sentence-notes' AND total_tokens > 0",
    ).get() as { a: number }).a;

  console.log(
    `批次：${batches.length} 个单元（${languages.join('/')}）· ` +
      Object.entries(byLang)
        .map(([lang, v]) => `${lang} ${v.units} 单元/${v.sentences} 句`)
        .join(' · '),
  );
  if (dry) {
    const estimate = Math.round((batches.length * avgTokens) / 1000);
    console.log(`dry：不调模型。按历史均值 ${Math.round(avgTokens)} tokens/批 估约 ${estimate}K tokens。`);
    closeDb();
    return;
  }
  if (!fs.existsSync('./.data/app.db')) {
    console.error('找不到 .data/app.db，请在仓库根目录运行');
    process.exit(1);
  }

  const spentBefore = tokensAt();
  const startedAt = Date.now();
  const failed: Batch[] = [];
  const incomplete: Batch[] = [];
  let cached = 0;
  let generated = 0;
  let done = 0;

  const run = async (batch: Batch, tag: string): Promise<boolean> => {
    try {
      const result = await runAsUser(batch.userId, () => annotateSentences(batch.language, batch.sentences));
      if (tag === '') done += 1;
      if (result.cached) cached += 1;
      else generated += 1;
      const translated = result.items.filter((item) => item.translation).length;
      const ok = translated === batch.sentences.length;
      console.log(
        `[${tag || String(done).padStart(3) + '/' + batches.length}] ${batch.language} 《${batch.label}》 ${batch.sentences.length} 句 · ` +
          `${result.cached ? '缓存' : '生成'}${ok ? '' : ` · 译文不全 ${translated}/${batch.sentences.length}`}`,
      );
      return ok;
    } catch (error) {
      if (tag === '') done += 1;
      console.warn(
        `[${tag || String(done).padStart(3) + '/' + batches.length}] ${batch.language} 《${batch.label}》 失败：${(error as Error).message.slice(0, 120)}`,
      );
      return false;
    }
  };

  // 简单工作池：并发受限，失败与「译文不全」的批次收集起来第二轮重试一次
  let cursor = 0;
  const worker = async () => {
    while (cursor < batches.length) {
      const batch = batches[cursor];
      cursor += 1;
      if (!(await run(batch, ''))) failed.push(batch);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));

  // 第二轮：只重试失败的（缓存已写好的会秒回 cached，不重复消耗）
  if (failed.length > 0) {
    console.log(`\n第二轮重试 ${failed.length} 个失败批次…`);
    const retry = failed.splice(0);
    let index = 0;
    for (const batch of retry) {
      index += 1;
      if (!(await run(batch, `R${index}/${retry.length}`))) incomplete.push(batch);
    }
  }

  const burned = tokensAt() - spentBefore;
  closeDb();
  console.log('\n==== 汇总 ====');
  console.log(`缓存命中 ${cached} · 本轮生成 ${generated} · 仍不完整/失败 ${incomplete.length}`);
  console.log(`消耗 tokens：${burned.toLocaleString('en-US')}（kind=sentence-notes 差值）· 耗时 ${Math.round((Date.now() - startedAt) / 1000)}s`);
  for (const batch of incomplete.slice(0, 20)) {
    console.log(`  未完成：${batch.language} 《${batch.label}》`);
  }
  if (incomplete.length > 20) console.log(`  … 等共 ${incomplete.length} 个`);
  if (incomplete.length > 0) console.log('提示：隔一段时间重跑本脚本即可补齐（已缓存的批次 0 token 秒回）。');
}

await main();
