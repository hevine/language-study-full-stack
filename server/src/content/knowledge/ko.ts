import type { KnowledgeTree } from './types';

/**
 * 韩语知识树 · 手写骨架（以 TOPIK II 为打样考试）。
 *
 * 三部分合起来才是一棵完整的韩语树：
 *   1. 这里的手写骨架 —— 考试 / 五项技能 / 11 个题型 / 卷面匹配规则；
 *   2. 内置语法库派生（content/grammar/ko.json → ko.grammar.*）；
 *   3. TOPIK 分级词库派生（content/knowledge/vocab.ts → ko.vocab.*）。
 *
 * 为什么题型是骨架的主干：韩语题池已经按 TOPIK II 的分项与大题名编写，
 * 卷面上唯一稳定可判的信息就是「分项 + 大题名」（写作再用题干区分）。
 * 因此先用题型做主考点，词汇节点经 questionVocab.ts 做次要关联参与图谱连通，
 * 避免把解析里顺带出现的词误升成主证据。
 *
 * 技能节点里的 ko.grammar / ko.vocab 与派生层声明的编码一致，合成时以这里为准；
 * 边上的权重与级别是教研估值（seed），等作答数据积累后再校准。
 */
export const KO_TREE: KnowledgeTree = {
  language: 'ko',
  nodes: [
    // ---- 考试 ----
    { code: 'ko.exam.topik2', kind: 'exam', name: 'TOPIK II（韩国语能力考试 3–6 级）', sort: 1 },

    // ---- 技能 ----
    { code: 'ko.listening', kind: 'skill', name: '听力', sectionKey: 'listening', sort: 1 },
    { code: 'ko.vocab', kind: 'skill', name: '词汇', sectionKey: 'vocab', sort: 2 },
    { code: 'ko.grammar', kind: 'skill', name: '语法', sectionKey: 'grammar', sort: 3 },
    { code: 'ko.reading', kind: 'skill', name: '阅读', sectionKey: 'reading', sort: 4 },
    { code: 'ko.writing', kind: 'skill', name: '写作', sectionKey: 'writing', sort: 5 },

    // ---- 听力题型 ----
    {
      code: 'ko.listening.conversation',
      kind: 'question_type',
      name: '对话理解',
      nameLocal: '대화 이해',
      parent: 'ko.listening',
      sectionKey: 'listening',
      levelBand: 'ko3',
      examWeight: 0.7,
      sort: 1,
      meta: { note: '两人对话，抓说话人当下要做的事、担心的问题与言外之意' },
    },
    {
      code: 'ko.listening.monologue',
      kind: 'question_type',
      name: '独白理解',
      nameLocal: '담화 이해',
      parent: 'ko.listening',
      sectionKey: 'listening',
      levelBand: 'ko3',
      examWeight: 0.7,
      sort: 2,
      meta: { note: '通知、说明类独白，抓变更点、条件与细节数字' },
    },
    {
      code: 'ko.listening.lecture',
      kind: 'question_type',
      name: '讲话理解',
      nameLocal: '강의 이해',
      parent: 'ko.listening',
      sectionKey: 'listening',
      levelBand: 'ko4',
      examWeight: 0.9,
      sort: 3,
      meta: { note: '讲座 / 访谈类长篇，抓中心思想与论据方向' },
    },

    // ---- 词汇题型 ----
    {
      code: 'ko.vocab.usage',
      kind: 'question_type',
      name: '词语运用与近义辨析',
      nameLocal: '어휘',
      parent: 'ko.vocab',
      sectionKey: 'vocab',
      levelBand: 'ko3',
      examWeight: 0.8,
      sort: 1,
      meta: { note: '填空选词、下划线近义词替换，考搭配与语境而非中文对应' },
    },
    {
      code: 'ko.vocab.proverb',
      kind: 'question_type',
      name: '俗语理解',
      nameLocal: '속담',
      parent: 'ko.vocab',
      sectionKey: 'vocab',
      levelBand: 'ko4',
      examWeight: 0.5,
      sort: 2,
      meta: { note: '固定俗语的整体含义，不能按字面逐词翻译' },
    },

    // ---- 语法题型 ----
    {
      code: 'ko.grammar.blank',
      kind: 'question_type',
      name: '语法填空',
      nameLocal: '문법',
      parent: 'ko.grammar',
      sectionKey: 'grammar',
      levelBand: 'ko3',
      examWeight: 0.8,
      sort: 1,
      meta: { note: '在空格处选连接方式 / 终结语尾，考句型意义与上下文呼应' },
    },

    // ---- 阅读题型 ----
    {
      code: 'ko.reading.detail',
      kind: 'question_type',
      name: '内容理解',
      nameLocal: '내용 이해',
      parent: 'ko.reading',
      sectionKey: 'reading',
      levelBand: 'ko3',
      examWeight: 0.9,
      sort: 1,
      meta: { note: '定位原文信息并辨认同义改写' },
    },
    {
      code: 'ko.reading.main-idea',
      kind: 'question_type',
      name: '中心思想',
      nameLocal: '중심 생각',
      parent: 'ko.reading',
      sectionKey: 'reading',
      levelBand: 'ko4',
      examWeight: 0.8,
      sort: 2,
      meta: { note: '抓首尾段与转折后的作者主张' },
    },
    {
      code: 'ko.reading.inference',
      kind: 'question_type',
      name: '推理判断',
      nameLocal: '추론',
      parent: 'ko.reading',
      sectionKey: 'reading',
      levelBand: 'ko5',
      examWeight: 0.8,
      sort: 3,
      meta: { note: '由论据与语气推出作者态度、隐含结论' },
    },

    // ---- 写作题型 ----
    {
      code: 'ko.writing.opinion',
      kind: 'question_type',
      name: '论述文 · 表明立场',
      nameLocal: '쓰기',
      parent: 'ko.writing',
      sectionKey: 'writing',
      levelBand: 'ko5',
      examWeight: 0.9,
      sort: 1,
      meta: { note: '400–500 字，先亮立场，再用具体经验支撑，兼顾反方' },
    },
    {
      code: 'ko.writing.explanation',
      kind: 'question_type',
      name: '说明文 · 图表资料',
      nameLocal: '쓰기',
      parent: 'ko.writing',
      sectionKey: 'writing',
      levelBand: 'ko4',
      examWeight: 0.8,
      sort: 2,
      meta: { note: '200–300 字，准确引用数据并给出解释与解决方向' },
    },
  ],
  edges: [
    // ---- 前置：先会题型再攻复合题型，不成环 ----
    { from: 'ko.listening.conversation', to: 'ko.listening.monologue', type: 'prereq' },
    { from: 'ko.listening.monologue', to: 'ko.listening.lecture', type: 'prereq' },
    { from: 'ko.vocab.proverb', to: 'ko.vocab.usage', type: 'prereq' },
    { from: 'ko.vocab.usage', to: 'ko.reading.detail', type: 'prereq' },
    { from: 'ko.grammar.blank', to: 'ko.reading.detail', type: 'prereq' },
    { from: 'ko.reading.detail', to: 'ko.reading.main-idea', type: 'prereq' },
    { from: 'ko.reading.detail', to: 'ko.reading.inference', type: 'prereq' },
    { from: 'ko.reading.main-idea', to: 'ko.reading.inference', type: 'prereq' },
    { from: 'ko.vocab.usage', to: 'ko.writing.opinion', type: 'prereq' },
    { from: 'ko.grammar.blank', to: 'ko.writing.opinion', type: 'prereq' },
    { from: 'ko.writing.explanation', to: 'ko.writing.opinion', type: 'prereq' },

    // ---- 类义：对比着学（落库时自动成对展开）----
    { from: 'ko.listening.conversation', to: 'ko.listening.monologue', type: 'similar' },
    { from: 'ko.reading.main-idea', to: 'ko.reading.inference', type: 'similar' },
    { from: 'ko.writing.opinion', to: 'ko.writing.explanation', type: 'similar' },

    // ---- 考查于：权重是教研估值，待作答数据校准 ----
    { from: 'ko.listening.conversation', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.7 },
    { from: 'ko.listening.monologue', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.7 },
    { from: 'ko.listening.lecture', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.9 },
    { from: 'ko.vocab.usage', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.8 },
    { from: 'ko.vocab.proverb', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.5 },
    { from: 'ko.grammar.blank', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.8 },
    { from: 'ko.reading.detail', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.9 },
    { from: 'ko.reading.main-idea', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.8 },
    { from: 'ko.reading.inference', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.8 },
    { from: 'ko.writing.opinion', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.9 },
    { from: 'ko.writing.explanation', to: 'ko.exam.topik2', type: 'tested_in', weight: 0.8 },
  ],
  matchers: [
    { code: 'ko.listening.conversation', sectionKey: 'listening', labels: ['대화 이해'] },
    { code: 'ko.listening.monologue', sectionKey: 'listening', labels: ['담화 이해'] },
    { code: 'ko.listening.lecture', sectionKey: 'listening', labels: ['강의 이해'] },
    { code: 'ko.vocab.usage', sectionKey: 'vocab', labels: ['어휘'] },
    { code: 'ko.vocab.proverb', sectionKey: 'vocab', labels: ['속담'] },
    { code: 'ko.grammar.blank', sectionKey: 'grammar', labels: ['문법'] },
    { code: 'ko.reading.detail', sectionKey: 'reading', labels: ['내용 이해'] },
    { code: 'ko.reading.main-idea', sectionKey: 'reading', labels: ['중심 생각'] },
    { code: 'ko.reading.inference', sectionKey: 'reading', labels: ['추론'] },
    // 写作大题都叫「쓰기」，靠题干里的任务动词区分
    { code: 'ko.writing.opinion', sectionKey: 'writing', labels: ['쓰기'], stemAny: ['자신의 의견을'] },
    { code: 'ko.writing.explanation', sectionKey: 'writing', labels: ['쓰기'], stemAny: ['참고하여'] },
  ],
};
