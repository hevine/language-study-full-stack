import { createHash } from 'node:crypto';
import { ConflictError, UpstreamError } from '../lib/errors';
import { logger } from '../lib/logger';
import { currentUserId } from '../auth/requestScope';
import { findRecentRun, insertRun, type AiSentenceItem } from '../repositories/aiBank';
import { providerForBaseUrl } from '../content/llmProviders';
import { chatJson, resolveLlmConfig, type TokenUsage } from './llm';
import type { Language } from '../domain/language';

/**
 * 长难句译文标注：教材来源的拆句任务只有原句（tasks.ts 里 translation 写死 null），
 * 这里按内容哈希做永久缓存——同一批句子只有第一次真正调模型，之后秒回零 token。
 * 结果写 ai_gen_runs（kind = 'sentence-notes'）但不进 ai_bank_items，
 * 因为这是阅读标注而不是练习题，不该出现在题库里。
 */

/** 译文不会过期：同一段句子内容永远复用第一次的标注 */
const NOTES_CACHE_MS = 365 * 24 * 60 * 60 * 1000;

const EMPTY_USAGE: TokenUsage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };

export interface SentenceNote {
  text: string;
  translation: string | null;
  tips: string[];
}

export interface SentenceNotesResult {
  cached: boolean;
  model: string;
  provider: string;
  items: SentenceNote[];
}

const SYSTEM: Record<Language, string> = {
  en: 'You are a rigorous English teacher who annotates difficult sentences for Chinese learners. Reply with a single JSON object and nothing else.',
  ja: 'あなたは中国人学習者向けに難文を解説する厳密な日本語教師です。返答は JSON オブジェクト 1 つのみ。',
  ko: '당신은 중국인 학습자를 위해 어려운 문장을 분석하는 꼼꼼한 한국어 교사입니다. 응답은 JSON 객체 하나만.',
};

const NATIVE: Record<Language, string> = { en: '英语', ja: '日语', ko: '韩语' };

/** 模型偶尔把 items 写成别的名字或直接给裸数组，先接住再逐条对号 */
const TolerantNotes = {
  safeParse: (value: unknown) => {
    const arr = extractItems(value);
    if (arr && arr.length > 0) return { success: true as const, data: { items: arr } };
    return {
      success: false as const,
      error: { issues: [{ path: [] as (string | number)[], message: '返回内容里找不到标注数组' }] },
    };
  },
};

function extractItems(value: unknown): unknown[] | null {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'object') return null;
  const obj = value as Record<string, unknown>;
  for (const key of ['items', 'sentences', 'notes', 'data', 'result', 'results']) {
    if (Array.isArray(obj[key]) && obj[key].length > 0) return obj[key] as unknown[];
  }
  if ('text' in obj) return [obj];
  return null;
}

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asTextArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(asText).filter(Boolean);
}

/** 对号入座用的宽松键：去掉空白和标点后比较，容忍模型照抄原句时的细微出入 */
function matchKey(text: string): string {
  return text.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
}

function cacheKeyOf(language: string, sentences: string[]): string {
  const hash = createHash('sha256').update(sentences.join('\n')).digest('hex');
  return `sentence-notes|${language}|${hash}`;
}

/** 从模型返回的标注里按宽松键找回每句的译文；对不上号的句子保持 null */
function alignNotes(sentences: string[], rawItems: unknown[]): SentenceNote[] {
  const byKey = new Map<string, { translation: string; tips: string[] }>();
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const record = entry as Record<string, unknown>;
    const translation = asText(record.translation ?? record.cn ?? record.chinese ?? record.zh);
    if (!translation) continue;
    const text = asText(record.text ?? record.sentence ?? record.original);
    if (text) byKey.set(matchKey(text), { translation, tips: asTextArray(record.tips) });
  }
  return sentences.map((text, index) => {
    const hit = byKey.get(matchKey(text));
    return { text, translation: hit?.translation ?? null, tips: hit?.tips ?? [] };
  });
}

export async function annotateSentences(language: Language, sentences: string[]): Promise<SentenceNotesResult> {
  const cacheKey = cacheKeyOf(language, sentences);

  const recent = findRecentRun(currentUserId(), cacheKey, NOTES_CACHE_MS);
  if (recent) {
    logger.info('sentence notes cache hit', { language, count: sentences.length, saved: recent.totalTokens });
    return {
      cached: true,
      model: recent.model ?? '',
      provider: recent.provider ?? '',
      items: alignNotes(sentences, recent.items),
    };
  }

  const { config } = resolveLlmConfig();
  if (!config) {
    throw new ConflictError('还没有可用的模型线路。到「设置 → 模型 Key 池」添加一条，长难句的译文就能自动补上。');
  }

  const startedAt = Date.now();
  const lines = sentences.map((sentence, index) => `${index + 1}. ${sentence}`);
  const raw = await chatJson(
    config,
    [
      { role: 'system', content: SYSTEM[language] },
      {
        role: 'user',
        content: [
          `【任务】逐句标注下面 ${sentences.length} 个${NATIVE[language]}句子，供备考学习使用。`,
          '【要求】',
          '- text：把原句原样照抄回来，一个字都不要改。',
          '- translation：把整句译成自然的中文，不要逐词直译。',
          '- tips：2–3 条中文拆解提示：主干是什么、从句/倒装/固定搭配在哪、容易译错的地方。',
          '【句子】',
          ...lines,
          '【输出 JSON】',
          '{"items":[{"text":"原句","translation":"中文译文","tips":["提示1","提示2"]}]}',
          '只输出 JSON 对象本身，不要 markdown 代码块，items 数量必须和句子数量一致。',
        ].join('\n'),
      },
    ],
    TolerantNotes,
    { temperature: 0.3, maxTokens: 4000, retries: 1, thinking: 'off' },
  );

  const items = alignNotes(sentences, raw.items);
  const hitCount = items.filter((item) => item.translation).length;
  if (hitCount === 0) {
    throw new UpstreamError('模型没有返回任何可用的译文，请稍后重试或换一条模型线路。');
  }

  const model = config.usedModel ?? config.model;
  const provider = providerForBaseUrl(config.baseUrl)?.name ?? '自定义接口';
  const usage = config.usage ?? EMPTY_USAGE;

  // 全部对上号才落缓存：缺译文的批次不缓存，下次打开还能重试补齐
  if (hitCount === sentences.length) {
    insertRun({
      userId: currentUserId(),
      cacheKey,
      language,
      kind: 'sentence-notes',
      levelId: 'sentence-notes',
      topic: sentences[0].slice(0, 120),
      planId: null,
      dayId: null,
      model,
      provider,
      promptTokens: usage.promptTokens,
      completionTokens: usage.completionTokens,
      totalTokens: usage.totalTokens,
      latencyMs: Date.now() - startedAt,
      items: items.map(
        (item): AiSentenceItem => ({
          type: 'sentence',
          text: item.text,
          translation: item.translation ?? '',
          tips: item.tips,
        }),
      ),
      newCount: 0,
      notice: null,
    });
  } else {
    logger.warn('sentence notes partial', { language, hit: hitCount, total: sentences.length });
  }

  return { cached: false, model, provider, items };
}
