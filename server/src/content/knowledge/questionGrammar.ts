/**
 * 题目 → 语法知识点挂接（英语 / 日语 / 韩语）。
 *
 * 语法库里每条语法点有 name（含句型与中文注解）和 structure（接续式），
 * 题目解析里则会用引号人工标注考到的句型，例如：
 *   日语：「～を中心に」「ても」「ぐらいで」
 *   韩语：‘-는커녕’ ‘-(이)라면’ ‘아무리 …더라도’
 * 这里把两边都归一化后做「相等 / 包含」匹配，命中的语法点作为**次要关联**
 * 挂进图谱（is_primary=0），不抢题型或词汇的主证据。
 *
 * 刻意不做全文扫词：解析里的虚词、助词碎片到处都是，会淹没真正的句型；
 * 只认人工标注过的引号片段。匹配不上的题目保持无语法关联即可 —— 语法库
 * 本身没有覆盖的句型，不能靠猜去补。
 */
import type { Language } from '../../domain/language';
import { grammarLibrary } from '../grammar';

export interface GrammarTag {
  /** 语法点节点编码，形如 ja.grammar.jp-055 */
  code: string;
  /** 命中的解析标注片段 */
  surface: string;
}

interface GrammarIndex {
  /** 归一化句型 → 节点编码，长句型优先 */
  variants: Array<{ key: string; code: string }>;
}

const MAX_LINKS = 2;
const caches = new Map<Language, GrammarIndex>();

/**
 * 解析标注与语法库写法不一致时的显式映射（只用于引号片段，不做自动词干猜测）。
 * 这里只放**整句或唯一片段**；「と」「面白い」这类通用词一律不进映射，
 * 它们的考点靠改写解析为「〜ないと」「ほど〜ない」来命中，见 scripts/normalizeGrammarExplanation.ts。
 */
const SURFACE_MAP: Record<string, string> = {
  '〜ていたようです': 'ja.grammar.jp-071', // ようだ（主观推断）的礼貌形
  '買ってみました': 'ja.grammar.jp-082', // てみる（尝试）
  '行けそうにない': 'ja.grammar.jp-068', // そうだ（样态）的否定
  'つきにくくなる': 'ja.grammar.jp-085', // やすい/にくい（难易）
  '昨日からの大雪で': 'ja.grammar.jp-215', // 〜から〜で（原因）：整句唯一，兼容旧解析写法
  // 韩语词尾太短，归一化后不足 2 字符会被通用匹配过滤掉；
  // 这里只登记解析里显式标注的规范写法，不做全文扫词。
  '-고': 'ko.grammar.kr-018', // 并列与先后
  '-(으)면': 'ko.grammar.kr-019', // 条件；否则会被更长的「-(으)면 안 되다」抢走
  '-이 아니라': 'ko.grammar.kr-226', // 不是……而是；否则会被「-만이 아니라」抢走
  '-았/었': 'ko.grammar.kr-027', // 过去
  '-아야 하다': 'ko.grammar.kr-046', // 必须
  '이유로': 'ko.grammar.kr-222', // N(으)로（原因）
  '아무리 …더라도': 'ko.grammar.kr-224', // 语法库写法带连字符，解析里用省略号代替换号部分
};

/** 去掉引号、接续符、空格与中文注解，只留下可比的句型骨架 */
function normalize(raw: string): string {
  return raw
    .replace(/[「」『』‘’“”"'《》〈〉（）()]/g, '')
    .replace(/[~～〜─—－]/g, '')
    .replace(/\s+/g, '')
    .replace(/^[+＋\-]+/, '')
    .replace(/[。、,，；;：:！!？?]/g, '')
    .toLowerCase();
}

/** 从 name / structure 里拆出可匹配的句型片段，丢掉「名词」「V-」这类说明前缀 */
function variantsOf(raw: string, language: Language): string[] {
  const pieces = raw
    .replace(/（[^）]*）/g, ' ')
    .split(/[\/、，,；;＋+]/)
    .map((piece) =>
      piece.replace(/^(名词|时间名词|数量|形容词|动词|助动词|普通形|[VvNnS])\s*[-－—]?/, '').trim(),
    );
  const min = language === 'en' ? 3 : 2;
  const out = new Set<string>();
  for (const piece of pieces) {
    const key = normalize(piece);
    if (key.length >= min) out.add(key);
  }
  return [...out];
}

function index(language: Language): GrammarIndex {
  const cached = caches.get(language);
  if (cached) return cached;
  const variants: Array<{ key: string; code: string }> = [];
  const seen = new Set<string>();
  const library = grammarLibrary(language);
  if (library) {
    for (const point of library.points) {
      const code = `${language}.grammar.${point.ref.toLowerCase()}`;
      for (const key of [...variantsOf(point.name, language), ...variantsOf(point.structure, language)]) {
        const unique = `${key}|${code}`;
        if (seen.has(unique)) continue;
        seen.add(unique);
        variants.push({ key, code });
      }
    }
  }
  // 长句型优先：解析里的「ぐらいで」应命中「ぐらい」，而不是更短的碎片
  variants.sort((a, b) => b.key.length - a.key.length || a.key.localeCompare(b.key));
  const built = { variants };
  caches.set(language, built);
  return built;
}

/** 解析里被引号人工标注的片段 */
function quoted(text: string): string[] {
  const out: string[] = [];
  const re = /[「『‘“"]([^」』’”"]+)[」』’”"]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const form = match[1].trim();
    if (form && !out.includes(form)) out.push(form);
  }
  return out;
}

/**
 * 给一道题找语法关联。全部是次要关联，返回顺序稳定。
 * 英语解析多为中文叙述 + 英文引文，语法点通常匹配不上，属正常情况。
 */
export function resolveGrammarTags(
  language: string,
  item: { sectionKey: string; explanation: string },
): GrammarTag[] {
  if (language !== 'en' && language !== 'ja' && language !== 'ko') return [];
  const lang = language as Language;
  const idx = index(lang);
  const tags: GrammarTag[] = [];
  const codes = new Set<string>();
  for (const raw of quoted(item.explanation ?? '')) {
    const key = normalize(raw);
    if (!key) continue;
    const mapped = SURFACE_MAP[raw] ?? SURFACE_MAP[raw.replace(/^[〜～~]+/, '')];
    if (mapped) {
      if (!codes.has(mapped)) {
        codes.add(mapped);
        tags.push({ code: mapped, surface: raw });
        if (tags.length >= MAX_LINKS) break;
      }
      continue;
    }
    let best: { key: string; code: string } | undefined;
    // 英语解析里的英文多是原文引句，片段过短会误命中普通单词（Don / the town），
    // 所以英语要求 ≥5 字符且几乎等长；日韩句型短，允许多一两个词尾（ぐらいで → ぐらい）。
    const minLength = lang === 'en' ? 5 : 2;
    const maxExtra = 3;
    for (const variant of idx.variants) {
      if (Math.min(variant.key.length, key.length) < minLength) continue;
      const extra = Math.abs(variant.key.length - key.length);
      if (variant.key !== key && (!key.includes(variant.key) && !variant.key.includes(key) || extra > maxExtra)) {
        continue;
      }
      best = variant;
      break;
    }
    if (!best || codes.has(best.code)) continue;
    codes.add(best.code);
    tags.push({ code: best.code, surface: raw });
    if (tags.length >= MAX_LINKS) break;
  }
  return tags;
}
