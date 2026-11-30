/**
 * TOPIK 分级词库 · 读取层
 *
 * 数据：同目录 ko-graded.json，由 tools/build_ko_lexicon.py 从教研原创词表生成。
 * 结构：ko1–ko6 六级，编码 KR-V-KO{n}-nnnn。
 *   每条含核心字段（term/roman/pos/cn/theme/origin/hanja/honorific/freq/level）
 *   + 精讲字段（mnemonic/example/exampleCn，detailed 为 true 时完整）。
 *
 * 约定：
 *   · 编码稳定不改义，扩容只续号；
 *   · term 全库唯一（一词一级）；
 *   · detailed=true 的词必须有 mnemonic/example/exampleCn，启动即校验。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

export type KoGradeLevel = 'ko1' | 'ko2' | 'ko3' | 'ko4' | 'ko5' | 'ko6';

export const KO_GRADE_ORDER: KoGradeLevel[] = ['ko1', 'ko2', 'ko3', 'ko4', 'ko5', 'ko6'];

const ORIGINS = ['汉字词', '固有词', '外来语', '混种'] as const;
const FREQS = ['超高频', '高频', '中频', '低频'] as const;

const WordSchema = z
  .object({
    code: z.string().regex(/^KR-V-KO[1-6]-\d{4}$/),
    term: z.string().min(1),
    roman: z.string().regex(/^[a-z ]+$/),
    pos: z.string().min(1),
    cn: z.string().min(1),
    theme: z.string().min(1),
    origin: z.enum(ORIGINS),
    hanja: z.string(),
    honorific: z.string(),
    freq: z.enum(FREQS),
    level: z.enum(['ko1', 'ko2', 'ko3', 'ko4', 'ko5', 'ko6']),
    mnemonic: z.string(),
    example: z.string(),
    exampleCn: z.string(),
    detailed: z.boolean(),
  })
  .strict();

const LevelSchema = z
  .object({
    id: z.enum(['ko1', 'ko2', 'ko3', 'ko4', 'ko5', 'ko6']),
    name: z.string().min(1),
    count: z.number().int().nonnegative(),
  })
  .strict();

const FileSchema = z
  .object({
    source: z.string().min(1),
    levels: z.array(LevelSchema).min(1),
    words: z.array(WordSchema),
  })
  .strict();

export type KoGradedWord = z.infer<typeof WordSchema>;
export type KoGradedLevelMeta = z.infer<typeof LevelSchema>;

function assertData(input: unknown): { source: string; levels: KoGradedLevelMeta[]; words: KoGradedWord[] } {
  const parsed = FileSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw new Error(`韩语分级词库不合法：${issue?.path.join('.') ?? '根'} ${issue?.message ?? ''}`);
  }
  const data = parsed.data;
  const fail = (message: string): never => {
    throw new Error(`韩语分级词库不合法：${message}`);
  };

  const levelIds = data.levels.map((level) => level.id);
  if (levelIds.join(',') !== KO_GRADE_ORDER.join(',')) {
    fail(`级别应为 ${KO_GRADE_ORDER.join(' / ')}，实际 ${levelIds.join(' / ')}`);
  }

  const codes = new Set<string>();
  const terms = new Set<string>();
  const counts = new Map<string, number>();
  const serials = new Map<string, number[]>();
  for (const word of data.words) {
    if (codes.has(word.code)) fail(`编码重复：${word.code}`);
    codes.add(word.code);
    if (terms.has(word.term)) fail(`词形重复：${word.term}`);
    terms.add(word.term);
    const levelFromCode = /^KR-V-(KO[1-6])-/.exec(word.code)?.[1];
    if (levelFromCode !== word.level.toUpperCase()) {
      fail(`${word.code} 级别应为 ${levelFromCode}，实际 ${word.level}`);
    }
    if (word.detailed && (!word.mnemonic || !word.example || !word.exampleCn)) {
      fail(`${word.code} 标记为精讲但字段不完整`);
    }
    counts.set(word.level, (counts.get(word.level) ?? 0) + 1);
    const serial = Number(/^KR-V-KO[1-6]-(\d{4})$/.exec(word.code)?.[1]);
    const list = serials.get(word.level) ?? [];
    list.push(serial);
    serials.set(word.level, list);
  }

  for (const level of data.levels) {
    const actual = counts.get(level.id) ?? 0;
    if (actual !== level.count) fail(`${level.id} 标注 ${level.count} 条，实际 ${actual} 条`);
    const nums = (serials.get(level.id) ?? []).sort((a, b) => a - b);
    if (nums.length && nums[0] === 0) fail(`${level.id} 编码从 0 开始`);
    if (nums.length && (nums[0] !== 1 || nums[nums.length - 1] !== nums.length)) {
      fail(`${level.id} 编码不连续（${nums[0]}–${nums[nums.length - 1]}，共 ${nums.length} 条）`);
    }
  }
  return data;
}

const DIR = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(DIR, 'ko-graded.json');

let cache: { source: string; levels: KoGradedLevelMeta[]; words: KoGradedWord[] } | null = null;

function load(): { source: string; levels: KoGradedLevelMeta[]; words: KoGradedWord[] } {
  if (cache) return cache;
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch (err) {
    throw new Error(`内置韩语分级词库读取失败：${(err as Error).message}`);
  }
  cache = assertData(raw);
  return cache;
}

export const KO_GRADED_SOURCE = (): string => load().source;
export const KO_GRADED_LEVELS = (): KoGradedLevelMeta[] => load().levels;
export const KO_GRADED_WORDS = (): KoGradedWord[] => load().words;

export function koGradedLevel(id: string): KoGradedLevelMeta | undefined {
  return load().levels.find((level) => level.id === id);
}

export function isKoGradeLevel(value: string): value is KoGradeLevel {
  return (KO_GRADE_ORDER as string[]).includes(value);
}

/** 按级别（可选）与关键词取分级词；关键词覆盖词形、罗马字、释义、主题 */
export function listKoGradedWords(options: { level?: string; query?: string } = {}): KoGradedWord[] {
  const { level, query } = options;
  const keyword = query?.trim().toLowerCase();
  return load().words.filter((word) => {
    if (level && word.level !== level) return false;
    if (!keyword) return true;
    return [word.term, word.roman, word.cn, word.theme, word.hanja].some((field) =>
      field.toLowerCase().includes(keyword),
    );
  });
}

/** 词形索引：精讲词库合并时判断某个词是否已在分级表里 */
export function koGradedByTerm(): Map<string, KoGradedWord> {
  return new Map(load().words.map((word) => [word.term, word]));
}