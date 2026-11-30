/**
 * 词汇知识图谱 · 从分级词库派生
 *
 * 一棵语种知识树 = 手写骨架 + 语法库派生 + 词汇库派生（本文件），启动期合成一次落库。
 *
 * 节点设计：
 *   <lang>.vocab                 词汇技能（根）
 *   <lang>.vocab.topic-NN        主题中枢，kind=topic
 *   <lang>.vocab.<词条编码小写>   词条节点，kind=vocab，挂在词汇技能下
 *     · name = 词形，nameLocal = 读音（日语假名 / 韩语罗马字 / 英语音标）
 *     · examId = toefl / jlpt / topik，sectionKey = vocab，levelBand 为级别
 *     · meta 存词性/释义/主题/频段/例句等原始字段
 *
 * 关系设计（边类型沿用 019 迁移）：
 *   related  词条 → 主题中枢（词属于某主题）
 *   similar  词条 ↔ 词条，声明单向、落库由仓储成对展开：
 *            英语来自 relations 里的「近 / 反」；日语来自 syn / ant 词形；
 *            韩语词库无 syn/ant，用相同 hanja 的汉字词根近似。
 *
 * 种子边幂等重写，节点只增不删（见 repositories/knowledge.ts）。
 */
import type { Language } from '../../domain/language';
import { JLPT_WORDS } from '../jlptGraded';
import { KO_GRADED_WORDS } from '../koGraded';
import { listLexEntries } from '../lexicon';
import { GRADED_WORDS } from '../toeflGraded';
import type { KnowledgeEdgeDef, KnowledgeNodeDef } from './types';

export interface VocabKnowledge {
  nodes: KnowledgeNodeDef[];
  edges: KnowledgeEdgeDef[];
}

/** 词汇技能节点编码：与语法技能 <lang>.grammar 平行 */
export function vocabSkillCode(language: Language): string {
  return `${language}.vocab`;
}

/** 从词形文本提取可能的词干，用于匹配 syn/ant（如「赤い」「愛嬌」「会い（名）」） */
function formKey(raw: string): string {
  return raw
    .replace(/（[^）]*）/g, '')
    .replace(/[〜~]/g, '')
    .trim()
    .toLowerCase();
}

function weightForFreq(freq: string): number {
  return freq === '超高频' ? 0.9 : freq === '高频' ? 0.7 : freq === '中频' ? 0.5 : 0.3;
}

/** 按词库出现顺序生成主题编码，词库顺序固定，编码不会漂移 */
function themeCodes(words: Array<{ theme: string }>): Map<string, string> {
  const codes = new Map<string, string>();
  for (const word of words) {
    if (codes.has(word.theme)) continue;
    codes.set(word.theme, `topic-${String(codes.size + 1).padStart(2, '0')}`);
  }
  return codes;
}

function pushTopicNodes(
  nodes: KnowledgeNodeDef[],
  language: Language,
  codes: Map<string, string>,
): void {
  const sorted = [...codes.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  for (const [theme, code] of sorted) {
    nodes.push({
      code: `${vocabSkillCode(language)}.${code}`,
      kind: 'topic',
      name: theme,
      sectionKey: 'vocab',
      sort: Number(code.slice(-2)),
    });
  }
}

/**
 * 英语 relations 字段里的「近 x, y；派 z」/「反 x」，只取近义与反义词形。
 * 派生词（派）不是同义关系，不进图谱；解析不出的多词短语也跳过，
 * 避免把「influence, impact」整段当成一个词。
 */
function relationTargets(raw: string, marker: '近' | '反'): string[] {
  const out: string[] = [];
  for (const segment of raw.split(/[；;]/)) {
    const part = segment.trim();
    if (!part.startsWith(marker)) continue;
    for (const piece of part.slice(1).split(/[,，、]/)) {
      const term = piece
        .replace(/\s+(?:n|v|adj|adv)\..*$/, '')
        .replace(/[（(].*$/, '')
        .trim()
        .toLowerCase();
      if (/^[a-z][a-z'-]*$/.test(term)) out.push(term);
    }
  }
  return out;
}

/** 英语：托福分级词库 → vocab 节点 + 主题边 + relations 近/反义词边 */
function enVocab(language: 'en'): VocabKnowledge {
  const words = GRADED_WORDS();
  const codes = themeCodes(words);
  const detailed = new Map(
    listLexEntries('en')
      .filter((entry) => Boolean(entry.code))
      .map((entry) => [entry.code, entry]),
  );
  const nodes: KnowledgeNodeDef[] = [
    { code: vocabSkillCode(language), kind: 'skill', name: '词汇', sectionKey: 'vocab', sort: 2 },
  ];
  const edges: KnowledgeEdgeDef[] = [];
  pushTopicNodes(nodes, language, codes);

  const termToNode = new Map<string, string>();
  for (const word of words) {
    termToNode.set(word.term.toLowerCase(), `en.vocab.${word.code.toLowerCase()}`);
  }

  words.forEach((word, index) => {
    const code = `en.vocab.${word.code.toLowerCase()}`;
    const entry = detailed.get(word.code);
    nodes.push({
      code,
      kind: 'vocab',
      name: word.term,
      nameLocal: word.ipa,
      parent: vocabSkillCode(language),
      examId: 'toefl',
      sectionKey: 'vocab',
      levelBand: word.level,
      examWeight: weightForFreq(word.band),
      sort: index + 1,
      meta: {
        code: word.code,
        term: word.term,
        ipa: word.ipa,
        pos: word.pos,
        cn: entry?.cn ?? '',
        theme: word.theme,
        forms: word.forms,
        relations: word.relations,
        band: word.band,
        mnemonic: entry?.mnemonic ?? '',
        example: entry?.example ?? '',
        exampleCn: entry?.exampleCn ?? '',
        detailed: Boolean(entry?.cn && entry?.example),
      },
    });
    const topic = codes.get(word.theme);
    if (topic) {
      edges.push({
        from: code,
        to: `${vocabSkillCode(language)}.${topic}`,
        type: 'related',
        weight: 1,
        confidence: 1,
      });
    }
  });

  const declared = new Set<string>();
  const addSimilar = (from: string, marker: '近' | '反', raw: string): void => {
    for (const target of relationTargets(raw, marker)) {
      const to = termToNode.get(target);
      if (!to || to === from) continue;
      const key = [from, to].sort().join('|');
      if (declared.has(key)) continue;
      declared.add(key);
      edges.push({ from, to, type: 'similar', confidence: 0.8 });
    }
  };
  for (const word of words) {
    const from = `en.vocab.${word.code.toLowerCase()}`;
    addSimilar(from, '近', word.relations);
    addSimilar(from, '反', word.relations);
  }

  return { nodes, edges };
}

/** 日语：JLPT 全量词库 → vocab 节点 + 主题边 + syn/ant 近义边 */
function jlptVocab(language: 'ja'): VocabKnowledge {
  const words = JLPT_WORDS();
  const codes = themeCodes(words);
  const nodes: KnowledgeNodeDef[] = [
    { code: vocabSkillCode(language), kind: 'skill', name: '词汇', sectionKey: 'vocab', sort: 2 },
  ];
  const edges: KnowledgeEdgeDef[] = [];
  pushTopicNodes(nodes, language, codes);

  const termToNode = new Map<string, string>();
  for (const word of words) {
    const key = formKey(word.term);
    if (!termToNode.has(key)) termToNode.set(key, `ja.vocab.${word.code.toLowerCase()}`);
  }

  words.forEach((word, index) => {
    const code = `ja.vocab.${word.code.toLowerCase()}`;
    nodes.push({
      code,
      kind: 'vocab',
      name: word.term,
      nameLocal: word.kana,
      parent: vocabSkillCode(language),
      examId: 'jlpt',
      sectionKey: 'vocab',
      levelBand: word.level,
      examWeight: weightForFreq(word.freq),
      sort: index + 1,
      meta: {
        code: word.code,
        kana: word.kana,
        pos: word.pos,
        cn: word.cn,
        theme: word.theme,
        freq: word.freq,
        example: word.example,
        exampleCn: word.exampleCn,
        inflections: word.inflections,
        syn: word.syn,
        ant: word.ant,
        derivation: word.derivation,
      },
    });
    const topic = codes.get(word.theme);
    if (topic) {
      edges.push({
        from: code,
        to: `${vocabSkillCode(language)}.${topic}`,
        type: 'related',
        weight: 1,
        confidence: 1,
      });
    }
  });

  const declared = new Set<string>();
  const addSimilar = (from: string, raw: string): void => {
    const to = termToNode.get(formKey(raw));
    if (!to || to === from) return;
    const key = [from, to].sort().join('|');
    if (declared.has(key)) return;
    declared.add(key);
    edges.push({ from, to, type: 'similar', confidence: 0.85 });
  };
  for (const word of words) {
    const from = `ja.vocab.${word.code.toLowerCase()}`;
    for (const raw of word.syn.split(/[、；;]/)) {
      if (raw.trim() && raw.trim() !== '—') addSimilar(from, raw);
    }
    for (const raw of word.ant.split(/[、；;]/)) {
      if (raw.trim() && raw.trim() !== '—') addSimilar(from, raw);
    }
  }

  return { nodes, edges };
}

/** 韩语：TOPIK 分级词库 → vocab 节点 + 主题边 + 同汉字词根近义边 */
function koVocab(language: 'ko'): VocabKnowledge {
  const words = KO_GRADED_WORDS();
  const codes = themeCodes(words);
  const nodes: KnowledgeNodeDef[] = [
    { code: vocabSkillCode(language), kind: 'skill', name: '词汇', sectionKey: 'vocab', sort: 2 },
  ];
  const edges: KnowledgeEdgeDef[] = [];
  pushTopicNodes(nodes, language, codes);

  words.forEach((word, index) => {
    const code = `ko.vocab.${word.code.toLowerCase()}`;
    nodes.push({
      code,
      kind: 'vocab',
      name: word.term,
      nameLocal: word.roman,
      parent: vocabSkillCode(language),
      examId: 'topik',
      sectionKey: 'vocab',
      levelBand: word.level,
      examWeight: weightForFreq(word.freq),
      sort: index + 1,
      meta: {
        code: word.code,
        term: word.term,
        roman: word.roman,
        pos: word.pos,
        cn: word.cn,
        theme: word.theme,
        origin: word.origin,
        hanja: word.hanja,
        honorific: word.honorific,
        freq: word.freq,
        mnemonic: word.mnemonic,
        example: word.example,
        exampleCn: word.exampleCn,
        detailed: word.detailed,
      },
    });
    const topic = codes.get(word.theme);
    if (topic) {
      edges.push({
        from: code,
        to: `${vocabSkillCode(language)}.${topic}`,
        type: 'related',
        weight: 1,
        confidence: 1,
      });
    }
  });

  // 韩语词库没有 syn/ant 字段；同 hanja 的汉字词视为同一词根的易混/类义关系。
  const byHanja = new Map<string, string[]>();
  for (const word of words) {
    if (!word.hanja) continue;
    const list = byHanja.get(word.hanja) ?? [];
    list.push(`ko.vocab.${word.code.toLowerCase()}`);
    byHanja.set(word.hanja, list);
  }
  const declared = new Set<string>();
  for (const list of byHanja.values()) {
    if (list.length < 2) continue;
    for (let i = 0; i < list.length; i += 1) {
      for (let j = i + 1; j < list.length; j += 1) {
        const key = [list[i], list[j]].sort().join('|');
        if (declared.has(key)) continue;
        declared.add(key);
        edges.push({ from: list[i], to: list[j], type: 'similar', confidence: 0.7 });
      }
    }
  }

  return { nodes, edges };
}

/** 按语种派生词汇图谱 */
export function vocabKnowledge(language: Language): VocabKnowledge | null {
  if (language === 'en') return enVocab(language);
  if (language === 'ja') return jlptVocab(language);
  if (language === 'ko') return koVocab(language);
  return null;
}
