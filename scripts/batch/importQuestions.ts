/**
 * 离线数据 B1-2：把批处理产出的题目导进题库，并挂到知识点上。
 *
 * 三条硬规则（都来自「学情诊断不能骗人」）：
 *   1. 题目身份按内容哈希去重，同一道题重跑不会变成两道；
 *   2. 挂接用 source='llm'，与规则挂接区分开，将来规则改版能单独回滚；
 *   3. 不合格的题直接丢并记账（选项不是 4 个、答案越界、解析太短、题干太短），
 *      宁缺勿滥——错题会让「推薄弱点」指向错误的结论。
 *
 *   npx tsx scripts/batch/importQuestions.ts --file scripts/batch/out/questions-result-ja.jsonl
 *   npx tsx scripts/batch/importQuestions.ts --file ... --dry
 */
import fs from 'node:fs';
import { closeDb, db } from '../../server/src/db';
import { questionIdOf } from '../../server/src/repositories/knowledge';

function arg(name: string, fallback = ''): string {
  const inline = process.argv.find((item) => item.startsWith(`--${name}=`));
  if (inline) return inline.slice(name.length + 3);
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const file = arg('file');
const dry = process.argv.includes('--dry');
if (!file || !fs.existsSync(file)) throw new Error(`找不到结果文件：${file}`);

interface Row {
  id: string;
  ok: boolean;
  value?: {
    stem?: string;
    passage?: string;
    options?: unknown;
    answerIdx?: unknown;
    explanation?: string;
    difficulty?: unknown;
  };
  meta?: { pointId?: string; code?: string; language?: string; name?: string; levelBand?: string; sectionKey?: string };
  error?: string;
}

const rows: Row[] = fs.readFileSync(file, 'utf8').split('\n').filter((line) => line.trim()).map((line) => {
  try { return JSON.parse(line) as Row; } catch { return { id: '?', ok: false, error: '半行' }; }
});

const rejects: Array<{ id: string; reason: string }> = [];
const accepted: Array<{
  id: string; language: string; sectionKey: string; label: string; stem: string; passage: string;
  options: string[]; answerIdx: number; explanation: string; difficulty: number; pointId: string;
}> = [];

const seen = new Set<string>();
const hasPoint = db.prepare('SELECT 1 FROM knowledge_points WHERE id = ?');

for (const row of rows) {
  if (!row.ok || !row.value) { rejects.push({ id: row.id, reason: row.error ?? '生成失败' }); continue; }
  const meta = row.meta ?? {};
  const pointId = meta.pointId ?? '';
  const language = meta.language ?? '';
  if (!pointId || !hasPoint.get(pointId)) { rejects.push({ id: row.id, reason: '知识点不存在' }); continue; }

  const stem = String(row.value.stem ?? '').trim();
  const rawOptions = Array.isArray(row.value.options) ? row.value.options.map((item) => String(item).trim()) : [];
  // 部分模型会给选项加「A. / B、」前缀，前端已单独渲染选项字母，这里统一剥掉避免显示成「A A. xxx」
  const letterPrefix = /^[A-Da-dＡ-Ｄ][.、．:：)）]\s*/;
  const options = rawOptions.every((item) => letterPrefix.test(item))
    ? rawOptions.map((item) => item.replace(letterPrefix, '').trim())
    : rawOptions;
  const answerIdx = Number(row.value.answerIdx);
  const explanation = String(row.value.explanation ?? '').trim();
  if (stem.length < 8) { rejects.push({ id: row.id, reason: '题干太短' }); continue; }
  if (options.length !== 4 || options.some((item) => !item)) { rejects.push({ id: row.id, reason: `选项数 ${options.length}` }); continue; }
  if (!Number.isInteger(answerIdx) || answerIdx < 0 || answerIdx > 3) { rejects.push({ id: row.id, reason: `答案越界 ${answerIdx}` }); continue; }
  if (explanation.length < 30) { rejects.push({ id: row.id, reason: '解析太短' }); continue; }
  if (new Set(options).size !== 4) { rejects.push({ id: row.id, reason: '选项重复' }); continue; }

  const sectionKey = meta.sectionKey || 'grammar';
  const questionId = questionIdOf({ language, sectionKey, stem, options });
  if (seen.has(questionId)) { rejects.push({ id: row.id, reason: '本次批次内重复' }); continue; }
  seen.add(questionId);

  const difficulty = Math.max(0, Math.min(1, Number(row.value.difficulty) || 0.5));
  accepted.push({
    id: questionId, language, sectionKey, label: meta.name ?? '', stem,
    passage: String(row.value.passage ?? '').trim(), options, answerIdx, explanation, difficulty, pointId,
  });
}

const existing = db.prepare('SELECT 1 FROM questions WHERE id = ?');
const fresh = accepted.filter((item) => !existing.get(item.id));
const duplicates = accepted.length - fresh.length;

console.log(`结果 ${rows.length} 条 → 合格 ${accepted.length} 条（库中已有 ${duplicates} 条）→ 新增 ${fresh.length} 条`);
if (rejects.length) {
  const byReason: Record<string, number> = {};
  for (const item of rejects) byReason[item.reason] = (byReason[item.reason] ?? 0) + 1;
  console.log(`拒收 ${rejects.length} 条：${Object.entries(byReason).map(([k, v]) => `${k}×${v}`).join(' · ')}`);
}
for (const item of fresh.slice(0, 3)) console.log(`  例：${item.stem.slice(0, 40)} → ${'ABCD'[item.answerIdx]} (${item.label})`);

if (dry) { console.log('--dry：未写库'); closeDb(); process.exit(0); }

const now = new Date().toISOString();
const insertQuestion = db.prepare(`
  INSERT INTO questions
    (id, language, exam_id, question_type, section_key, label, stem, passage, options_json,
     answer_idx, answer_text, explanation, difficulty, source_type, source_ref, owner_user_id,
     status, created_at)
  VALUES
    (@id, @language, @examId, 'choice', @sectionKey, @label, @stem, @passage, @options,
     @answerIdx, '', @explanation, @difficulty, 'ai_bank', @sourceRef, NULL, 'active', @now)
`);
const linkPoint = db.prepare(`
  INSERT INTO question_knowledge (question_id, knowledge_point_id, weight, is_primary, source)
  VALUES (?, ?, 1, 1, 'llm')
  ON CONFLICT(question_id, knowledge_point_id) DO UPDATE SET weight = 1, is_primary = 1, source = 'llm'
`);

const sourceRef = `batch:${new Date().toISOString().slice(0, 10)}`;
const EXAM: Record<string, string> = { en: 'toefl', ja: 'jlpt', ko: 'topik' };
const tx = db.transaction(() => {
  for (const item of fresh) {
    insertQuestion.run({
      id: item.id, language: item.language, examId: EXAM[item.language] ?? '', sectionKey: item.sectionKey,
      label: item.label, stem: item.stem, passage: item.passage, options: JSON.stringify(item.options),
      answerIdx: item.answerIdx, explanation: item.explanation, difficulty: item.difficulty, sourceRef, now,
    });
    linkPoint.run(item.id, item.pointId);
  }
});
tx();

console.log(`已写库：${fresh.length} 题，挂接 ${fresh.length} 个知识点（source=llm）`);
const after = db.prepare(`
  SELECT (SELECT COUNT(*) FROM questions) AS questions,
         (SELECT COUNT(DISTINCT knowledge_point_id) FROM question_knowledge) AS points
`).get() as { questions: number; points: number };
console.log(`当前题库 ${after.questions} 题 / 已覆盖知识点 ${after.points} 个`);
closeDb();
