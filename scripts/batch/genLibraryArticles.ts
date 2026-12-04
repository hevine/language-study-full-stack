/**
 * 内置精读语料库扩充：按语种批量生成学术/考试风格文章，写入 library.gen.ts。
 *
 * 现有内置库每语种 4 篇（library.xx.ts + library.xx.extra.ts），本脚本每语种再补 8 篇。
 * 生成结果先落 scripts/batch/out/library-gen.jsonl（断点续跑，同一语种+标题不重跑），
 * 再统一编译成 server/src/content/library.gen.ts，由 services/content.ts 合并进回退池。
 *
 *   npx tsx scripts/batch/genLibraryArticles.ts --dry
 *   npx tsx scripts/batch/genLibraryArticles.ts --lang en --count 8
 *   npx tsx scripts/batch/genLibraryArticles.ts            # 三语各 8 篇
 */
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { closeDb } from '../../server/src/db';
import { chatJson, resolveLlmConfig } from '../../server/src/services/llm';
import { providerForBaseUrl } from '../../server/src/content/llmProviders';
import type { Language } from '../../server/src/domain/language';

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : undefined;
}
const flag = (name: string): boolean => process.argv.includes(`--${name}`);

const dry = flag('dry');
const onlyLang = arg('lang') as Language | undefined;
const count = Number(arg('count') ?? 8) || 8;
const OUT_JSONL = path.resolve(process.cwd(), 'scripts', 'batch', 'out', 'library-gen.jsonl');
const OUT_TS = path.resolve(process.cwd(), 'server', 'src', 'content', 'library.gen.ts');

const TOPICS: Record<Language, string[]> = {
  en: [
    'The Economics of Second-Hand Markets',
    'How Cities Adapt to Extreme Heat',
    'The Science of Habit Formation',
    'Deep-Sea Exploration and New Species',
    'The History of Paper and Knowledge Storage',
    'Why Some Languages Disappear',
    'Microbial Life in the Human Gut',
    'Remote Work and the Future of Urban Design',
  ],
  ja: [
    'コンビニ文化と地域社会',
    '鉄道と通勤時間の変化',
    '花粉症と森林管理',
    '和食が世界遺産になった理由',
    '少子化と地方創生',
    'ロボット介護の現状と課題',
    '敬語とSNSの言葉づかい',
    '伝統工芸の後継者不足',
  ],
  ko: [
    '카페 문화와 청년 창업',
    '한강 르네상스와 도시 재생',
    '김치의 과학과 세계화',
    '고령화와 돌봄 경제',
    'K-콘텐츠와 언어 학습',
    '서울의 주거비와 청년 세대',
    '한국어 높임말의 변화',
    '전통 시장과 온라인 유통',
  ],
};

const LANG_LABEL: Record<Language, string> = { en: '英语', ja: '日语', ko: '韩语' };

const Paragraph = z.object({
  text: z.string().min(80),
  translation: z.string().min(20),
  tips: z.array(z.string()).default([]),
});
const Vocab = z.object({
  term: z.string().min(1),
  reading: z.string().default(''),
  pos: z.string().default(''),
  meaning: z.string().min(1),
  example: z.string().default(''),
});
const Question = z.object({
  prompt: z.string().min(10),
  options: z.array(z.string().min(1)).length(4),
  answer: z.number().int().min(0).max(3),
  explain: z.string().default(''),
});
const Article = z.object({
  title: z.string().min(1),
  paragraphs: z.array(Paragraph).min(4).max(6),
  vocab: z.array(Vocab).min(8).max(12),
  questions: z.array(Question).min(3).max(5),
});

type Generated = {
  language: Language;
  topic: string;
  at: string;
  article: z.infer<typeof Article>;
};

function loadExisting(): Generated[] {
  if (!fs.existsSync(OUT_JSONL)) return [];
  return fs
    .readFileSync(OUT_JSONL, 'utf8')
    .split('\n')
    .filter((line) => line.trim())
    .flatMap((line) => {
      try {
        return [JSON.parse(line) as Generated];
      } catch {
        return [];
      }
    });
}

function buildPrompt(language: Language, topic: string): { system: string; user: string } {
  const label = LANG_LABEL[language];
  return {
    system: [
      `你是${label}考试的阅读教研员，为「外语考证宝典」编写内置精读文章。`,
      '硬性要求：',
      `1. 正文用${language === 'en' ? '英文' : language === 'ja' ? '日文' : '韩文'}撰写，4–6 段，总长 ${language === 'en' ? '550–750 词' : '900–1400 字'}，学术/说明文风格，信息密度高；`,
      '2. 每段配简体中文译文（逐段对应）与 1–2 条中文阅读提示（长难句解析或论证结构）；',
      '3. 10 个生词：目标语言词形、读音、词性、中文释义、目标语言例句；',
      '4. 4 道四选一阅读题：题干与选项用目标语言，解析用简体中文并点明原文依据；',
      '5. 只输出一个 JSON 对象，不要 Markdown、不要解释。',
    ].join('\n'),
    user: [
      `主题：${topic}`,
      'JSON 结构：',
      '{"title":"…","paragraphs":[{"text":"…","translation":"…","tips":["…"]}],"vocab":[{"term":"…","reading":"…","pos":"…","meaning":"…","example":"…"}],"questions":[{"prompt":"…","options":["…","…","…","…"],"answer":0,"explain":"…"}]}',
      '注意：paragraphs 4–6 段，vocab 10 个，questions 4 道；answer 是 0–3 的选项下标。',
    ].join('\n'),
  };
}

async function generateOne(language: Language, topic: string): Promise<Generated> {
  const { config } = resolveLlmConfig();
  if (!config) throw new Error('没有可用的模型线路');
  const label = `${providerForBaseUrl(config.baseUrl)?.name ?? '自定义'} ${config.usedModel ?? config.model}`;
  const { system, user } = buildPrompt(language, topic);
  const article = await chatJson(
    config,
    [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    Article,
    { temperature: 0.7, maxTokens: 12000, retries: 1 },
  );
  const usage = config.usage ?? { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
  console.log(`  ✓ ${topic} · ${label} · ${usage.totalTokens} tok · ${article.paragraphs.length} 段 / ${article.vocab.length} 词 / ${article.questions.length} 题`);
  return { language, topic, at: new Date().toISOString(), article };
}

const VAR: Record<Language, string> = {
  en: 'EN_LIBRARY_GEN',
  ja: 'JA_LIBRARY_GEN',
  ko: 'KO_LIBRARY_GEN',
};

function compile(all: Generated[]): void {
  const blocks: string[] = [
    "import type { ArticlePayload } from '../domain/types';",
    '',
    '/**',
    ' * 内置精读库 · 生成篇（scripts/batch/genLibraryArticles.ts 产出，勿手改）。',
    ' * 与 library.<lang>.ts / .extra.ts 合并后按天轮换，仅作为无模型时的回退内容。',
    ' */',
    '',
  ];
  for (const language of ['en', 'ja', 'ko'] as Language[]) {
    const items = all.filter((row) => row.language === language);
    blocks.push(`export const ${VAR[language]}: ArticlePayload[] = ${JSON.stringify(
      items.map(({ article }) => ({
        title: article.title,
        body: article.paragraphs.map((p) => p.text).join('\n\n'),
        translation: article.paragraphs.map((p) => p.translation).join('\n\n'),
        vocab: article.vocab,
        questions: article.questions,
        readingScript: {
          segments: article.paragraphs.map((p) => ({
            text: p.text,
            translation: p.translation,
            tips: p.tips,
          })),
        },
      })),
      null,
      2,
    )};\n`);
  }
  fs.writeFileSync(OUT_TS, `${blocks.join('\n')}\n`, 'utf8');
  console.log(`\n已编译 ${OUT_TS}（${all.length} 篇）`);
}

async function main(): Promise<void> {
  const all = loadExisting();
  const done = new Set(all.map((row) => `${row.language}|${row.topic}`));
  const languages: Language[] = onlyLang ? [onlyLang] : ['en', 'ja', 'ko'];

  for (const language of languages) {
    const topics = TOPICS[language].slice(0, count);
    for (const topic of topics) {
      const key = `${language}|${topic}`;
      if (done.has(key)) {
        console.log(`~ 跳过已生成：${key}`);
        continue;
      }
      console.log(`\n== ${LANG_LABEL[language]} · ${topic}`);
      if (dry) continue;
      try {
        const row = await generateOne(language, topic);
        fs.appendFileSync(OUT_JSONL, `${JSON.stringify(row)}\n`, 'utf8');
        all.push(row);
        done.add(key);
        compile(all);
      } catch (error) {
        console.warn(`  ✗ 失败：${(error as Error).message.slice(0, 200)}`);
      }
    }
  }

  closeDb();
  console.log(`\n==== 汇总 ====`);
  console.log(`本次目标 ${languages.reduce((sum, lang) => sum + Math.min(count, TOPICS[lang].length), 0)} 篇 · 已有 ${all.length} 篇`);
}

await main();
