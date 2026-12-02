import type { KnowledgeTree } from './types';

/**
 * 日语知识树 · 手写骨架（以 JLPT 为打样考试）。
 *
 * 三部分合起来才是一棵完整的日语树：
 *   1. 这里的手写骨架 —— 考试 / 五项技能 / 14 个题型 / 卷面匹配规则；
 *   2. 内置语法库派生（content/grammar/ja.json → ja.grammar.*）；
 *   3. JLPT 分级词库派生（content/knowledge/vocab.ts → ja.vocab.*）。
 *
 * 重要：vocab 分项刻意不写 matcher。
 * 41 道词汇题继续由 questionVocab.ts 按解析人工标注词挂到词汇节点并作主考点；
 * 其余 83 道（文法 / 聴解 / 読解 / 記述）才走这里的题型主考点。
 * 若给 vocab 也加 matcher，题型会抢走主考点，把已验证的 41 个词汇证据降级。
 *
 * 题型按 JLPT 卷面大题名归组： Listening 問題1–5 对应新JLPT 的五种题型，
 * Reading 問題4–7 对应短文/中短文/长文/情報検索；旧标签（課題理解等）
 * 与「問題N · 聴解」指向同一节点，保证新旧卷面都能挂上。
 */
export const JA_TREE: KnowledgeTree = {
  language: 'ja',
  nodes: [
    // ---- 考试 ----
    { code: 'ja.exam.jlpt', kind: 'exam', name: 'JLPT 日本语能力考试', sort: 1 },

    // ---- 技能 ----
    { code: 'ja.listening', kind: 'skill', name: '听力', sectionKey: 'listening', sort: 1 },
    { code: 'ja.vocab', kind: 'skill', name: '词汇', sectionKey: 'vocab', sort: 2 },
    { code: 'ja.grammar', kind: 'skill', name: '语法', sectionKey: 'grammar', sort: 3 },
    { code: 'ja.reading', kind: 'skill', name: '阅读', sectionKey: 'reading', sort: 4 },
    { code: 'ja.writing', kind: 'skill', name: '写作', sectionKey: 'writing', sort: 5 },

    // ---- 听力题型 ----
    {
      code: 'ja.listening.task-comprehension',
      kind: 'question_type',
      name: '课题理解',
      nameLocal: '課題理解',
      parent: 'ja.listening',
      sectionKey: 'listening',
      levelBand: 'N4',
      examWeight: 0.8,
      sort: 1,
      meta: { note: '问题1：听清晰场景，抓接下来要做什么' },
    },
    {
      code: 'ja.listening.point-comprehension',
      kind: 'question_type',
      name: '要点理解',
      nameLocal: 'ポイント理解',
      parent: 'ja.listening',
      sectionKey: 'listening',
      levelBand: 'N3',
      examWeight: 0.8,
      sort: 2,
      meta: { note: '问题2：先给问题再听，抓原因与关键句' },
    },
    {
      code: 'ja.listening.general-comprehension',
      kind: 'question_type',
      name: '概要理解',
      nameLocal: '概要理解',
      parent: 'ja.listening',
      sectionKey: 'listening',
      levelBand: 'N2',
      examWeight: 0.7,
      sort: 3,
      meta: { note: '问题3：听独白，抓主旨与说话人意图' },
    },
    {
      code: 'ja.listening.immediate-response',
      kind: 'question_type',
      name: '即时应答',
      nameLocal: '即時応答',
      parent: 'ja.listening',
      sectionKey: 'listening',
      levelBand: 'N3',
      examWeight: 0.6,
      sort: 4,
      meta: { note: '问题4：短句接话，选自然得体的回应' },
    },
    {
      code: 'ja.listening.integrated-comprehension',
      kind: 'question_type',
      name: '综合理解',
      nameLocal: '統合理解',
      parent: 'ja.listening',
      sectionKey: 'listening',
      levelBand: 'N1',
      examWeight: 0.9,
      sort: 5,
      meta: { note: '问题5：多段信息对照整合' },
    },

    // ---- 语法题型 ----
    {
      code: 'ja.grammar.form',
      kind: 'question_type',
      name: '语法形式判断',
      nameLocal: '文法形式の判断',
      parent: 'ja.grammar',
      sectionKey: 'grammar',
      levelBand: 'N3',
      examWeight: 0.8,
      sort: 1,
      meta: { note: '问题1/文法形式：选符合句意的接续与句型' },
    },
    {
      code: 'ja.grammar.assembly',
      kind: 'question_type',
      name: '句子排列',
      nameLocal: '文の組み立て',
      parent: 'ja.grammar',
      sectionKey: 'grammar',
      levelBand: 'N2',
      examWeight: 0.8,
      sort: 2,
      meta: { note: '问题2：四块排序，考句子结构与修饰关系' },
    },
    {
      code: 'ja.grammar.context',
      kind: 'question_type',
      name: '文章语法',
      nameLocal: '文章の文法',
      parent: 'ja.grammar',
      sectionKey: 'grammar',
      levelBand: 'N2',
      examWeight: 0.9,
      sort: 3,
      meta: { note: '问题3/文法：补全短文中的接续、指示与逻辑' },
    },

    // ---- 阅读题型 ----
    {
      code: 'ja.reading.short-content',
      kind: 'question_type',
      name: '内容理解（短文）',
      parent: 'ja.reading',
      sectionKey: 'reading',
      levelBand: 'N4',
      examWeight: 0.7,
      sort: 1,
    },
    {
      code: 'ja.reading.medium-content',
      kind: 'question_type',
      name: '内容理解（中短文）',
      parent: 'ja.reading',
      sectionKey: 'reading',
      levelBand: 'N3',
      examWeight: 0.9,
      sort: 2,
      meta: { note: '含旧标签「内容理解」：定位原文信息并辨认同义改写' },
    },
    {
      code: 'ja.reading.long-claim',
      kind: 'question_type',
      name: '主张理解（长文）',
      parent: 'ja.reading',
      sectionKey: 'reading',
      levelBand: 'N2',
      examWeight: 0.8,
      sort: 3,
      meta: { note: '含旧标签「主張」：抓长文论点与作者立场' },
    },
    {
      code: 'ja.reading.main-idea',
      kind: 'question_type',
      name: '主旨理解',
      parent: 'ja.reading',
      sectionKey: 'reading',
      levelBand: 'N2',
      examWeight: 0.7,
      sort: 4,
    },
    {
      code: 'ja.reading.information-retrieval',
      kind: 'question_type',
      name: '信息检索',
      nameLocal: '情報検索',
      parent: 'ja.reading',
      sectionKey: 'reading',
      levelBand: 'N2',
      examWeight: 0.6,
      sort: 5,
      meta: { note: '问题7：从广告/通知等多则材料中快速定位条件' },
    },

    // ---- 写作题型 ----
    {
      code: 'ja.writing.essay',
      kind: 'question_type',
      name: '命题记述',
      nameLocal: '記述',
      parent: 'ja.writing',
      sectionKey: 'writing',
      levelBand: 'N2',
      examWeight: 0.8,
      sort: 1,
      meta: { note: '300 字以内陈述观点，重结构与具体例证' },
    },
  ],
  edges: [
    // ---- 前置：由易到难，不成环 ----
    { from: 'ja.listening.task-comprehension', to: 'ja.listening.point-comprehension', type: 'prereq' },
    { from: 'ja.listening.point-comprehension', to: 'ja.listening.general-comprehension', type: 'prereq' },
    { from: 'ja.listening.general-comprehension', to: 'ja.listening.immediate-response', type: 'prereq' },
    { from: 'ja.listening.immediate-response', to: 'ja.listening.integrated-comprehension', type: 'prereq' },
    { from: 'ja.grammar.form', to: 'ja.grammar.assembly', type: 'prereq' },
    { from: 'ja.grammar.assembly', to: 'ja.grammar.context', type: 'prereq' },
    { from: 'ja.grammar.form', to: 'ja.reading.short-content', type: 'prereq' },
    { from: 'ja.reading.short-content', to: 'ja.reading.medium-content', type: 'prereq' },
    { from: 'ja.reading.medium-content', to: 'ja.reading.long-claim', type: 'prereq' },
    { from: 'ja.reading.medium-content', to: 'ja.reading.main-idea', type: 'prereq' },
    { from: 'ja.reading.long-claim', to: 'ja.writing.essay', type: 'prereq' },

    // ---- 类义：对比着学（落库时自动成对展开）----
    { from: 'ja.listening.task-comprehension', to: 'ja.listening.point-comprehension', type: 'similar' },
    { from: 'ja.reading.long-claim', to: 'ja.reading.main-idea', type: 'similar' },
    { from: 'ja.grammar.form', to: 'ja.grammar.assembly', type: 'similar' },

    // ---- 考查于 ----
    { from: 'ja.listening.task-comprehension', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
    { from: 'ja.listening.point-comprehension', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
    { from: 'ja.listening.general-comprehension', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.7 },
    { from: 'ja.listening.immediate-response', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.6 },
    { from: 'ja.listening.integrated-comprehension', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.9 },
    { from: 'ja.grammar.form', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
    { from: 'ja.grammar.assembly', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
    { from: 'ja.grammar.context', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.9 },
    { from: 'ja.reading.short-content', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.7 },
    { from: 'ja.reading.medium-content', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.9 },
    { from: 'ja.reading.long-claim', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
    { from: 'ja.reading.main-idea', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.7 },
    { from: 'ja.reading.information-retrieval', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.6 },
    { from: 'ja.writing.essay', to: 'ja.exam.jlpt', type: 'tested_in', weight: 0.8 },
  ],
  matchers: [
    // 只有非词汇分项：词汇题继续走 questionVocab 的词形主证据
    { code: 'ja.listening.task-comprehension', sectionKey: 'listening', labels: ['課題理解', '問題1 · 聴解'] },
    { code: 'ja.listening.point-comprehension', sectionKey: 'listening', labels: ['ポイント理解', '問題2 · 聴解'] },
    { code: 'ja.listening.general-comprehension', sectionKey: 'listening', labels: ['概要理解', '問題3 · 聴解'] },
    { code: 'ja.listening.immediate-response', sectionKey: 'listening', labels: ['即時応答', '問題4 · 聴解'] },
    { code: 'ja.listening.integrated-comprehension', sectionKey: 'listening', labels: ['統合理解', '問題5 · 聴解'] },
    { code: 'ja.grammar.form', sectionKey: 'grammar', labels: ['文法形式', '問題1 · 文法'] },
    { code: 'ja.grammar.assembly', sectionKey: 'grammar', labels: ['問題2 · 文法'] },
    { code: 'ja.grammar.context', sectionKey: 'grammar', labels: ['問題3 · 文法'] },
    { code: 'ja.reading.short-content', sectionKey: 'reading', labels: ['問題4 · 読解'] },
    {
      code: 'ja.reading.medium-content',
      sectionKey: 'reading',
      labels: ['内容理解', '問題5 · 読解'],
    },
    { code: 'ja.reading.long-claim', sectionKey: 'reading', labels: ['主張', '問題6 · 読解'] },
    { code: 'ja.reading.main-idea', sectionKey: 'reading', labels: ['主旨'] },
    { code: 'ja.reading.information-retrieval', sectionKey: 'reading', labels: ['問題7 · 読解'] },
    { code: 'ja.writing.essay', sectionKey: 'writing', labels: ['記述'] },
  ],
};
