import type { Language } from '../../domain/language';
import { grammarKnowledge, grammarLibrary, GRAMMAR_LANGUAGES } from '../grammar';
import { vocabKnowledge } from './vocab';
import { EN_TREE } from './en';
import { JA_TREE } from './ja';
import { KO_TREE } from './ko';
import type { KnowledgeTree, KnowledgeNodeDef, KnowledgeEdgeDef } from './types';

/**
 * 内置知识树登记处。
 *
 * 一棵语种知识树 = 手写的骨架（考试 / 技能 / 题型 / 匹配规则，content/knowledge/<code>.ts）
 *                + 内置语法库派生的节点与边（语法点、错因规则，content/grammar/<code>.json）
 *                + 内置词库派生的节点与边（vocab 节点、主题与近义关系，content/knowledge/vocab.ts）。
 * 三部分在启动期合成一次再落库；节点编码重复时以手写骨架为准。
 *
 * 加一个语种的骨架 = 加一个 content/knowledge/<code>.ts + 在下面登记一行。
 * 三语都有手写骨架（题型与匹配规则）：日语的 vocab 分项刻意不设 matcher，
 * 词汇题继续靠 questionVocab.ts 按词形挂接，非词汇题才走题型 matcher。
 */
const BASE_TREES: Partial<Record<Language, KnowledgeTree>> = {
  en: EN_TREE,
  ja: JA_TREE,
  ko: KO_TREE,
};

function compose(language: Language): KnowledgeTree | null {
  const base = BASE_TREES[language] ?? null;
  const grammar = grammarKnowledge(language);
  const vocab = vocabKnowledge(language);
  const declared = new Set(base?.nodes.map((node) => node.code) ?? []);

  // 把派生部分并进一棵树：手写骨架优先，派生节点按编码去重，边全部保留
  const nodes: KnowledgeNodeDef[] = [...(base?.nodes ?? [])];
  const edges: KnowledgeEdgeDef[] = [...(base?.edges ?? [])];
  for (const part of [grammar, vocab]) {
    if (!part) continue;
    for (const node of part.nodes) {
      if (declared.has(node.code)) continue;
      declared.add(node.code);
      nodes.push(node);
    }
    edges.push(...part.edges);
  }

  if (!base && nodes.length === 0) return null;
  if (!base) return { language, nodes, edges, matchers: [] };
  return { ...base, nodes, edges };
}

const TREES = new Map<Language, KnowledgeTree>();
for (const language of GRAMMAR_LANGUAGES) {
  const tree = compose(language);
  if (tree) TREES.set(language, tree);
}

export const KNOWLEDGE_TREES: KnowledgeTree[] = [...TREES.values()];

export function treeFor(language: string): KnowledgeTree | null {
  return TREES.get(language as Language) ?? null;
}

/** 该语种是否有手写的骨架树（题型与匹配规则）。没有骨架的语种题目对不上知识点 */
export function hasBaseTree(language: string): boolean {
  return Boolean(BASE_TREES[language as Language]);
}

export * from './types';
