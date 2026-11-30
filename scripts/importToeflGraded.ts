/**
 * 教研《托福分级词汇表》→ 内置分级词库 JSON。
 *
 * 用法：
 *   tsx scripts/importToeflGraded.ts <1600词.md> [--check-500 <500词.md>] [--check-1200 <1200词.md>]
 *                                    [--out <输出路径>] [--check]
 *
 * 约定：
 *   · 1600 词主表是唯一数据源；500 / 1200 只用于校验「是否为子集」，不单独入库；
 *   · scripts/toefl-supplement.json 是题目考点回补词（当前 3 条），独立成文件，
 *     教研主表将来重导时不会把它们冲掉；只续号，不改主表已有编码与级别；
 *   · 编码 EN-V-0001 ～ EN-V-1603 连续；L1–L5 主表各 320 条，回补后按实际重算；
 *   · 表里没有中文释义、记忆法、例句——分别由 toefl-enhanced/ 补齐，保持主表原样。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

type Grade = 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

interface GradedWord {
  code: string;
  term: string;
  pos: string;
  ipa: string;
  theme: string;
  forms: string;
  relations: string;
  band: string;
  level: Grade;
}

interface LevelMeta {
  id: Grade;
  name: string;
  cefr: string;
  count: number;
}

const GRADE_ORDER: Grade[] = ['L1', 'L2', 'L3', 'L4', 'L5'];
const GRADE_META: Record<Grade, { name: string; cefr: string }> = {
  L1: { name: 'L1 基础', cefr: 'A2' },
  L2: { name: 'L2 核心', cefr: 'B1' },
  L3: { name: 'L3 进阶', cefr: 'B2' },
  L4: { name: 'L4 学术高频', cefr: 'C1' },
  L5: { name: 'L5 高难·低频', cefr: 'C2' },
};

const CODE_RE = /^EN-V-(\d{3,4})$/;
const SUPPLEMENT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'toefl-supplement.json');
const HEADER_CELLS = new Set(['编码', '原形', '词性', '音标（美）', '主题', '词形变化', '近义/反义/派生', '频段']);

function parseTable(file: string): GradedWord[] {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const words: GradedWord[] = [];
  let current: Grade | null = null;

  for (const raw of lines) {
    const line = raw.trim();
    const heading = /^##\s+(L[1-5])\s/.exec(line);
    if (heading) {
      current = heading[1] as Grade;
      continue;
    }
    if (!line.startsWith('|')) continue;

    const cells = line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
    if (cells.length !== 8) continue;
    if (HEADER_CELLS.has(cells[0]) || /^:?-+:?$/.test(cells[0])) continue;

    const [code, termRaw, pos, ipa, theme, forms, relations, band] = cells as [
      string, string, string, string, string, string, string, string,
    ];
    if (!CODE_RE.test(code)) continue;
    if (!current) throw new Error(`词条 ${code} 不在任何 L1–L5 分节下`);
    words.push({
      code,
      term: termRaw.replace(/\*\*/g, '').trim(),
      pos,
      ipa,
      theme,
      forms,
      relations,
      band,
      level: current,
    });
  }
  return words;
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function validate(words: GradedWord[], expectedPerLevel: number): LevelMeta[] {
  assert(words.length === expectedPerLevel * GRADE_ORDER.length, `词条总数应为 ${expectedPerLevel * 5}，实际 ${words.length}`);

  const codes = new Set<string>();
  const terms = new Set<string>();
  const counters = new Map<Grade, number>(GRADE_ORDER.map((grade) => [grade, 0]));

  let prevSerial = 0;
  for (const word of words) {
    for (const [field, value] of Object.entries(word)) {
      assert(value !== '', `${word.code} 的字段 ${field} 为空`);
    }
    assert(!codes.has(word.code), `编码重复：${word.code}`);
    codes.add(word.code);
    const key = word.term.toLowerCase();
    assert(!terms.has(key), `词形重复：${word.term}`);
    terms.add(key);

    const serial = Number(CODE_RE.exec(word.code)?.[1]);
    assert(serial === prevSerial + 1, `编码不连续：${prevSerial} 之后出现 ${serial}`);
    prevSerial = serial;

    counters.set(word.level, (counters.get(word.level) ?? 0) + 1);
  }

  return GRADE_ORDER.map((grade) => {
    const count = counters.get(grade) ?? 0;
    assert(count === expectedPerLevel, `${grade} 应为 ${expectedPerLevel} 条，实际 ${count}`);
    return { id: grade, ...GRADE_META[grade], count };
  });
}

/** 题目考点回补词：只追加续号词，复用主表主题，不改动主表已有词条 */
function loadSupplement(main: GradedWord[]): GradedWord[] {
  if (!fs.existsSync(SUPPLEMENT)) return [];
  const raw: unknown = JSON.parse(fs.readFileSync(SUPPLEMENT, 'utf8'));
  assert(Array.isArray(raw), 'toefl-supplement.json 应为词条数组');
  const rows = raw as GradedWord[];
  const codes = new Set(main.map((word) => word.code));
  const terms = new Set(main.map((word) => word.term.toLowerCase()));
  let serial = Number(CODE_RE.exec(main[main.length - 1].code)?.[1] ?? 0);
  for (const word of rows) {
    for (const [field, value] of Object.entries(word)) {
      assert(value !== '', `补充词 ${word.code} 的字段 ${field} 为空`);
    }
    assert(!codes.has(word.code), `补充词编码重复：${word.code}`);
    assert(!terms.has(word.term.toLowerCase()), `补充词词形重复：${word.term}`);
    assert(GRADE_ORDER.includes(word.level), `补充词 ${word.code} 级别不合法：${word.level}`);
    const number = Number(CODE_RE.exec(word.code)?.[1]);
    assert(number === serial + 1, `补充词编码不连续：${serial} 之后出现 ${number}`);
    serial = number;
    codes.add(word.code);
    terms.add(word.term.toLowerCase());
  }
  return rows;
}

function assertSubset(superset: GradedWord[], file: string, label: string): void {
  const pool = new Set(superset.map((word) => word.term.toLowerCase()));
  const rows = parseTable(file);
  const missing = rows.filter((word) => !pool.has(word.term.toLowerCase()));
  assert(missing.length === 0, `${label} 有 ${missing.length} 个词不在主表：${missing.slice(0, 5).map((w) => w.term).join(', ')}`);
  console.log(`  ✓ ${label}：${rows.length} 条，全部包含在主表中`);
}

function argValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

function main(): void {
  const source = process.argv[2];
  if (!source || source.startsWith('--')) {
    throw new Error('请传入 1600 词主表的 md 路径');
  }
  const perLevel = Number(argValue('--per-level') ?? 320);
  const words = parseTable(source);
  const levels = validate(words, perLevel);
  const supplement = process.argv.includes('--no-supplement') ? [] : loadSupplement(words);
  if (supplement.length) {
    words.push(...supplement);
    for (const level of levels) level.count = words.filter((word) => word.level === level.id).length;
  }

  console.log(
    `主表：${words.length - supplement.length} 条 + 回补 ${supplement.length} 条 = ${words.length} 条，` +
      levels.map((level) => `${level.id} ${level.count}`).join(' / '),
  );

  const subset500 = argValue('--check-500');
  const subset1200 = argValue('--check-1200');
  if (subset500) assertSubset(words, subset500, '500 词表');
  if (subset1200) assertSubset(words, subset1200, '1200 词表');

  if (process.argv.includes('--check')) {
    console.log('校验通过（未写入）');
    return;
  }

  const out = argValue('--out') ?? path.resolve('server/src/content/toefl-graded.json');
  const payload = {
    source: supplement.length
      ? `教研《托福分级词汇表》1600 词主表（L1–L5 各 320） + 题目考点回补 ${supplement.length} 词（scripts/toefl-supplement.json）；编码 EN-V-0001–EN-V-${String(1600 + supplement.length).padStart(4, '0')}`
      : '教研《托福分级词汇表》1600 词主表：L1–L5 各 320 词，编码 EN-V-0001–EN-V-1600',
    levels,
    words,
  };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`已写入 ${out}（${words.length} 条，${(fs.statSync(out).size / 1024).toFixed(0)} KB）`);
}

main();
