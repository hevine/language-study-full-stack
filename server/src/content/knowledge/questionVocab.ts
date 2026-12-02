/**
 * 题目 → 词汇知识点挂接（日语 / 韩语）。
 *
 * 日语的 vocab 分项没有 matcher（题型骨架只覆盖非词汇题），41 道词汇题靠这里
 * 按词形挂到词汇节点；韩语则题型 matcher 给主证据、词汇节点做次要关联。
 * 两种语言共用下面两条铁律：
 *   1. 主考点只认解析里人工标注的词（引号 或 X＝中文 的左侧），且必须先命中词库
 *      （含显式映射）；启发式扫全文会把碎片当成考点，污染掌握度；主考点宁缺毋滥。
 *      韩语题型 matcher 已经在仓储层给了主考点，若某题没匹配上题型，解析标注词才顶上。
 *   2. 全文扫出来的词只做次要关联（is_primary = 0），不参与掌握度聚合，误挂也不影响诊断。
 *
 * 日语过滤规则：
 *   · term 至少 2 字、kana 至少 3 拍（「あぶら/くべつ/つつむ」有效，「あさ/かな」排除）；
 *   · kana 只用于解析人工标注词，全文扫词一律只用 term —— 假名会跨词边界误命中，
 *     例如「最もよいものを」里的「いもの」会被认成「鋳物」；
 *   · 活用形/异体字（勝った/まぶしい）走 JA_SURFACE_MAP 显式映射，不做自动词干猜测；
 *   · 最长优先，命中串被更长命中串包含时跳过，避免「いさん」寄生在「けいさん」上。
 *
 * 韩语过滤规则：
 *   · 词库里有 109 个单字条（이/게/수/장…），全文扫词一律排除单字，只收 ≥2 音节；
 *   · 解析里的 ‘…’ / “…” / 「…」 引号词是人工标注考点，可走 KO_SURFACE_MAP 映射；
 *   · 韩语是黏着语，词尾与助词会改变表面形，不做自动词干猜测，只做显式映射；
 *   · 全文命中最多 3 条，比日语更保守，避免长句中的高频词淹没题型主证据。
 *
 * 英语过滤规则：
 *   · 已有题型 matcher 作主考点，词汇节点只做次要关联；只处理 vocab 分项；
 *   · 只取题干/解析引号里的考点词（去掉 Markdown 加粗），词库命中才挂；
 *   · 不做全文扫词：英语解析里顺带出现的 distractor（below / every / predict）
 *     会被当成关联词，污染题-词检索；宁可留空也不挂噪声。
 */
import type { Language } from '../../domain/language';
import { JLPT_WORDS } from '../jlptGraded';
import { KO_GRADED_WORDS } from '../koGraded';
import { GRADED_WORDS } from '../toeflGraded';

export interface VocabTag {
  /** 词汇节点编码，形如 ja.vocab.jp-v-n4-0594 / ko.vocab.kr-v-ko3-1178 */
  code: string;
  /** 命中的表面词形，便于抽检与解释 */
  surface: string;
  /** 是否主考点（仅词汇题解析里人工标注、且命中词库者为 true） */
  primary: boolean;
}

interface VocabIndex {
  byTerm: Map<string, string>;
  /** 日语假名索引；韩语为空（罗马字不用于匹配韩文文本） */
  byKana: Map<string, string>;
  /** 按长度降序，供最长优先匹配 */
  forms: string[];
}

const MAX_SECONDARY = 5;
const MAX_SECONDARY_KO = 3;

/**
 * 日语：题目用活用形/异体字/派生词，词库只收录原形时的显式映射。
 * 只作用于词汇题解析里人工标注的词，逐条列出 —— 不做自动词干猜测，
 * 避免之前自动扫 kana 踩过的「最もよいものを」→「いもの」→「鋳物」误挂坑。
 */
const JA_SURFACE_MAP: Record<string, string> = {
  勝った: '勝つ',
  涙を流す: '流す',
  簡単な: '簡単',
  交換して: '交換',
  話して: '話す',
  人工的: '人工',
  まぶしい: '眩しい',
};

/**
 * 韩语：题目里的活用形 / 词库暂未收录的词 → 语义最接近的词库词条。
 * 只作用于解析里人工标注的引号词；括号内是教研复核时要回补的词形。
 * 这里宁可挂到上位语义节点，也不自动截词干（韩语词尾切分极易切错）。
 */
const KO_SURFACE_MAP: Record<string, string> = {
  꿋꿋이: '끈기', // 꿋꿋하다 未收录 → 「韧劲」
  못마땅한: '불만족', // 못마땅하다 未收录 → 「不满」
  못마땅하다: '불만족',
  빈약해서: '부족하다', // 빈약하다 未收录 → 「不足」
  이유로: '원인', // 이유 未收录 → 「原因」
  '빈 수레가 요란하다': '속담', // 整条俗语按「俗语」节点承接
};

let enCached: VocabIndex | null = null;
let jaCached: VocabIndex | null = null;
let koCached: VocabIndex | null = null;

function enIndex(): VocabIndex {
  if (enCached) return enCached;
  const byTerm = new Map<string, string>();
  const byKana = new Map<string, string>();
  for (const word of GRADED_WORDS()) {
    const term = word.term.toLowerCase();
    // 3 字母以下的词（act / use / air …）在英语长句里几乎必然误命中
    if (term.length < 4) continue;
    const code = `en.vocab.${word.code.toLowerCase()}`;
    if (!byTerm.has(term)) byTerm.set(term, code);
  }
  const forms = [...byTerm.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));
  enCached = { byTerm, byKana, forms };
  return enCached;
}

function jaIndex(): VocabIndex {
  if (jaCached) return jaCached;
  const byTerm = new Map<string, string>();
  const byKana = new Map<string, string>();
  for (const word of JLPT_WORDS()) {
    const code = `ja.vocab.${word.code.toLowerCase()}`;
    if (word.term.length >= 2 && !byTerm.has(word.term)) byTerm.set(word.term, code);
    if (word.kana.length >= 3 && !byKana.has(word.kana)) byKana.set(word.kana, code);
  }
  // 全文扫词只用 term：kana 会跨词边界误命中（「最もよいものを」→「いもの」→「鋳物」）。
  // kana 只在解析首引号里使用，那里是人工标注的考点词，边界可靠。
  const forms = [...byTerm.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));
  jaCached = { byTerm, byKana, forms };
  return jaCached;
}

function koIndex(): VocabIndex {
  if (koCached) return koCached;
  const byTerm = new Map<string, string>();
  const byKana = new Map<string, string>();
  for (const word of KO_GRADED_WORDS()) {
    // 单字条（이/게/수/장…）不参与题目匹配：在韩文长句里几乎必然误命中
    if (word.term.length < 2) continue;
    const code = `ko.vocab.${word.code.toLowerCase()}`;
    if (!byTerm.has(word.term)) byTerm.set(word.term, code);
  }
  const forms = [...byTerm.keys()].sort((a, b) => b.length - a.length || a.localeCompare(b));
  koCached = { byTerm, byKana, forms };
  return koCached;
}

/** 日语解析里人工标注的词：「...」日文引号，或 X＝中文（问题3「文脈規定」）的等号左侧 */
function jaQuotedForms(text: string): string[] {
  const out: string[] = [];
  const re = /「([^」]+)」/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const form = match[1].trim();
    if (form && !out.includes(form)) out.push(form);
  }
  // X＝中文：等号左侧可能是「うがい」「調子」这类词；先收进来，命中词库才作数
  const eqRe = /([^\s，。、；：（）()]+)\s*[＝=]\s*/g;
  while ((match = eqRe.exec(text))) {
    const form = match[1].trim();
    if (form && /[\u3040-\u30ff\u4e00-\u9faf]/.test(form) && !out.includes(form)) out.push(form);
  }
  return out;
}

/** 韩语解析里人工标注的词：单引号 / 双引号 / 日文引号内的韩文片段 */
function koQuotedForms(text: string): string[] {
  const out: string[] = [];
  const re = /[‘'“"「]([^’'”"」]+)[’'”"」]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const form = match[1].trim();
    if (form.length >= 2 && /[\uac00-\ud7a3]/.test(form) && !out.includes(form)) out.push(form);
  }
  return out;
}

/** 题目表面词先过显式映射（勝った→勝つ / 못마땅한→불만족），再查词库 */
function mappedCode(form: string, idx: VocabIndex, map: Record<string, string>): string | undefined {
  return codeOf(map[form] ?? form, idx);
}

function codeOf(form: string, idx: VocabIndex): string | undefined {
  return idx.byTerm.get(form) ?? (form.length >= 3 ? idx.byKana.get(form) : undefined);
}

/** 在一段文本里最长优先抽出命中的词条，按节点编码去重 */
function matchText(text: string, idx: VocabIndex): Array<{ code: string; surface: string }> {
  const out: Array<{ code: string; surface: string }> = [];
  const codes = new Set<string>();
  for (const form of idx.forms) {
    if (!text.includes(form)) continue;
    // 已被更长的命中串覆盖，跳过（如「いさん」被「けいさん」覆盖）
    if (out.some((hit) => hit.surface.includes(form))) continue;
    const code = codeOf(form, idx);
    if (!code || codes.has(code)) continue;
    codes.add(code);
    out.push({ code, surface: form });
  }
  return out;
}

/** 按节点编码去重，主考点在前 */
function collect(primary: { code: string; surface: string } | undefined, hits: Array<{ code: string; surface: string }>, limit: number): VocabTag[] {
  const tags: VocabTag[] = [];
  const codes = new Set<string>();
  if (primary) {
    tags.push({ ...primary, primary: true });
    codes.add(primary.code);
  }
  for (const hit of hits) {
    if (codes.has(hit.code)) continue;
    if (tags.length >= limit) break;
    codes.add(hit.code);
    tags.push({ ...hit, primary: false });
  }
  return tags;
}

/** 英语题干里的考点词：“…”/‘…’/`…`，去掉 Markdown 加粗 */
function enQuotedForms(text: string): string[] {
  const out: string[] = [];
  const re = /[“"'`]([^”"'`<>]+)[”"'`<>]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const form = match[1].replace(/\*+/g, '').trim().toLowerCase();
    if (/^[a-z][a-z'-]{3,}$/.test(form) && !out.includes(form)) out.push(form);
  }
  return out;
}

function enVocabTags(item: { sectionKey: string; stem: string; explanation: string }): VocabTag[] {
  // 英语的题型 matcher 已经是主考点；这里只给词汇题补词级关联
  if (item.sectionKey !== 'vocab') return [];
  const idx = enIndex();
  const text = `${item.explanation ?? ''} ${item.stem ?? ''}`;
  const quoted = enQuotedForms(text);
  const hits: Array<{ code: string; surface: string }> = [];
  for (const form of quoted) {
    const code = idx.byTerm.get(form);
    if (code && !hits.some((hit) => hit.code === code)) hits.push({ code, surface: form });
  }
  let primary: { code: string; surface: string } | undefined;
  for (const form of quoted) {
    const code = idx.byTerm.get(form);
    if (code) {
      primary = { code, surface: form };
      break;
    }
  }
  return collect(primary, hits, 1 + MAX_SECONDARY_KO);
}

function jaVocabTags(item: { sectionKey: string; stem: string; explanation: string }): VocabTag[] {
  const idx = jaIndex();
  const explanation = item.explanation ?? '';
  const text = `${explanation} ${item.stem ?? ''}`;

  // 只有词汇题的词才是主考点。语法/阅读/听力题考的是句型与理解能力，
  // 把解析里顺带出现的词升成主考点会误诊（如「お目にかかる」题被判成「会う」弱）。
  let primary: { code: string; surface: string } | undefined;
  if (item.sectionKey === 'vocab') {
    for (const form of jaQuotedForms(explanation)) {
      const code = mappedCode(form, idx, JA_SURFACE_MAP);
      if (code) {
        primary = { code, surface: form };
        break;
      }
    }
  }
  return collect(primary, matchText(text, idx), 1 + MAX_SECONDARY);
}

function koVocabTags(item: { sectionKey: string; stem: string; explanation: string }): VocabTag[] {
  const idx = koIndex();
  const explanation = item.explanation ?? '';
  const text = `${explanation} ${item.stem ?? ''}`;
  const quoted = koQuotedForms(explanation);

  // 题型 matcher 已经在仓储层给了主考点；这里只在没匹配上题型时兜底，
  // 且同样只认词汇题解析里人工标注、命中词库的词。
  let primary: { code: string; surface: string } | undefined;
  if (item.sectionKey === 'vocab') {
    for (const form of quoted) {
      const code = mappedCode(form, idx, KO_SURFACE_MAP);
      if (code) {
        primary = { code, surface: form };
        break;
      }
    }
  }

  // 次要关联：解析引号词优先，其次才是全文命中的词（最多 3 条）
  const hits: Array<{ code: string; surface: string }> = [];
  for (const form of quoted) {
    const code = mappedCode(form, idx, KO_SURFACE_MAP);
    if (code) hits.push({ code, surface: form });
  }
  hits.push(...matchText(text, idx));
  return collect(primary, hits, 1 + MAX_SECONDARY_KO);
}

/**
 * 给一道题找词汇考点。返回顺序稳定：主考点在前，次要关联在后。
 * 英语已有题型 matcher，词汇只做次要关联；其它语种返回空数组。
 */
export function resolveVocabTags(
  language: string,
  item: { sectionKey: string; stem: string; explanation: string },
): VocabTag[] {
  if (language === 'en') return enVocabTags(item);
  if (language === 'ja') return jaVocabTags(item);
  if (language === 'ko') return koVocabTags(item);
  return [];
}
