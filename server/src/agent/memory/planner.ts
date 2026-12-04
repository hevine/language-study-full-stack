/**
 * 候选池 / 每日计划 / 主动提问意图（R-006，设计文档 §3 与 §3.5）。
 *
 * 铁律：选题、配额、统计全部由确定性规则完成；LLM 只负责「说话」——
 * 今日目标一句话、引导问题、鼓励语。LLM 拿不到改选题的权力：
 * 它按 index 回填话术，缺了或越界就回落模板，计划永远是规则算出来的那份。
 *
 * 候选池是独立函数：每日计划与对话里的「来几道题」共用同一份实现，
 * 保证「问出来的」和「计划里的」选题逻辑一致。
 */
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { db } from '../../db';
import { todayISO } from '../../lib/date';
import { logger } from '../../lib/logger';
import type { AgentEvent, AgentRequest, AgentRuntime } from '../core';
import { verify } from '../core/verifier';
import { AgentRunSchema, type AgentRun, type Artifact } from '../protocols';
import type { AgentDeps } from '../ports';
import type { LangCode } from '../types';
import { aggregateProfile, recordEvent, type ProfileSnapshot } from './store';
import { memoryContext } from './distill';

// ---------------------------------------------------------------------------
// 候选池（设计文档 §3.1）
// ---------------------------------------------------------------------------

export interface Candidate {
  kind: 'due-error' | 'weak-drill' | 'curve-consolidate' | 'bootstrap';
  title: string;
  /** 「为什么选它」：计划与对话共用，千人千面必须可解释 */
  reason: string;
  minutes: number;
  ruleId?: string;
  cardId?: string;
  question?: string;
  answer?: string;
}

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max)}…` : clean;
}

/** 到期错题：FSRS 调度状态在 loop_cards（SM-2 变体），due_date <= today 的错题卡按优先级取前 N */
export function dueErrorCards(userId: string, lang: string, limit = 5): Candidate[] {
  const rows = db
    .prepare(
      `SELECT id, rule_id, front, back, due_date, interval_days, lapses
       FROM loop_cards
       WHERE user_id = ? AND lang = ? AND status = 'active' AND kind = 'error' AND due_date <= ?
       ORDER BY due_date ASC, lapses DESC
       LIMIT ?`,
    )
    .all(userId, lang, todayISO(), limit) as Array<{
    id: string;
    rule_id: string | null;
    front: string;
    back: string;
    due_date: string;
    interval_days: number;
    lapses: number;
  }>;
  return rows.map((row) => {
    const overdue = Math.max(0, Math.round((Date.now() - new Date(`${row.due_date}T23:59:59`).getTime()) / 86_400_000));
    return {
      kind: 'due-error' as const,
      title: truncate(row.front, 40),
      reason: `到期错题 · 错因=${row.rule_id ?? '未标注'} · 逾期 ${overdue} 天 · 已错 ${row.lapses} 次`,
      minutes: 3,
      ruleId: row.rule_id ?? undefined,
      cardId: row.id,
      question: row.front,
      answer: row.back,
    };
  });
}

/** 薄弱项微练 + 曲线巩固：画像给数据，这里只做映射 */
function drillCandidates(profile: ProfileSnapshot): Candidate[] {
  const out: Candidate[] = [];
  for (const item of profile.weak) {
    out.push({
      kind: 'weak-drill',
      title: `微练：${item.ruleId}`,
      reason: `薄弱项 · 正确率 ${Math.round(item.acc * 100)}%（${item.n} 次）`,
      minutes: 4,
      ruleId: item.ruleId,
    });
  }
  // 曲线推进：近 7 日整体正确率偏低 → 降档并加巩固量（上调一档的时机由 difficulty_comfort 记录，P2 先不生成加档任务）
  if (profile.acc7Overall !== null && profile.acc7Overall < 0.5) {
    const weakest = profile.ability[0];
    if (weakest) {
      out.push({
        kind: 'curve-consolidate',
        title: `巩固：${weakest.ruleId}`,
        reason: `近 7 日正确率 ${Math.round(profile.acc7Overall * 100)}%，先降档巩固再推进`,
        minutes: 4,
        ruleId: weakest.ruleId,
      });
    }
  }
  return out;
}

/** 汇总候选池：每日计划与对话练习共用这一个入口 */
export function candidatePool(userId: string, lang: string, profile?: ProfileSnapshot): Candidate[] {
  const snap = profile ?? aggregateProfile(userId, lang);
  const pool = [...dueErrorCards(userId, lang), ...drillCandidates(snap)];
  if (pool.length === 0) {
    pool.push({
      kind: 'bootstrap',
      title: '先让我认识你',
      reason: '还没有错题与复习记录，先做一次批改或句子拆解，我才知道从哪开始',
      minutes: 5,
    });
  }
  return pool;
}

// ---------------------------------------------------------------------------
// 配额组装（§3.2）：按 daily_minutes 切预算，难度带 = difficulty_comfort ± 0.1（P2 只记档位不生成加档题）
// ---------------------------------------------------------------------------

export function assembleQuota(pool: Candidate[], dailyMinutes: number, maxTasks = 5): Candidate[] {
  const out: Candidate[] = [];
  let used = 0;
  const dueErrors = pool.filter((item) => item.kind === 'due-error');
  const drills = pool.filter((item) => item.kind === 'weak-drill' || item.kind === 'curve-consolidate');
  const bootstrap = pool.filter((item) => item.kind === 'bootstrap');

  // 15min ≈ 错题×3 + 微练×1；预算从重要到次要填，超出今天分钟数的砍掉
  for (const item of [...dueErrors, ...drills, ...bootstrap]) {
    if (out.length >= maxTasks) break;
    if (used + item.minutes > dailyMinutes + 2) continue;
    out.push(item);
    used += item.minutes;
  }
  return out;
}

// ---------------------------------------------------------------------------
// 每日计划（§3.3）：当日幂等，LLM 只编排话术
// ---------------------------------------------------------------------------

export interface DailyPlanTask {
  title: string;
  reason: string;
  minutes: number;
  starter: string;
  encourage: string;
  kind: Candidate['kind'];
  ruleId?: string;
  cardId?: string;
  /** 用户勾选完成的时间（§3.4 回流：完成率进画像，影响次日配额松紧） */
  doneAt?: string;
}

export interface DailyPlan {
  id: string;
  userId: string;
  lang: string;
  date: string;
  goal: string;
  intro: string;
  tasks: DailyPlanTask[];
  source: 'llm' | 'rule';
  createdAt: string;
}

interface PlanRow {
  id: string;
  user_id: string;
  lang: string;
  date: string;
  goal: string;
  intro: string;
  tasks: string;
  source: string;
  created_at: string;
}

function rowToPlan(row: PlanRow): DailyPlan {
  let tasks: DailyPlanTask[] = [];
  try {
    tasks = JSON.parse(row.tasks) as DailyPlanTask[];
  } catch {
    tasks = [];
  }
  return {
    id: row.id,
    userId: row.user_id,
    lang: row.lang,
    date: row.date,
    goal: row.goal,
    intro: row.intro,
    tasks,
    source: row.source === 'llm' ? 'llm' : 'rule',
    createdAt: row.created_at,
  };
}

/** 必须带语种查：同一天日/英/韩各有一份计划，不能因为「同一天」就把别的语种计划端出来 */
export function getDailyPlan(userId: string, lang: string, date = todayISO()): DailyPlan | null {
  const row = db
    .prepare('SELECT * FROM daily_plans WHERE user_id = ? AND lang = ? AND date = ?')
    .get(userId, lang, date) as PlanRow | undefined;
  return row ? rowToPlan(row) : null;
}

/**
 * 话术字数上限（字）。输出越短越省 token，也越不容易越过 max_tokens 触发「整段重发」。
 * 故意不在 zod 里设 max：模型偶尔写超时，本地截断即可，
 * 校验失败会再花一次调用去「修复」，反而更贵。
 */
const VOICE_LIMIT = { goal: 40, intro: 120, starter: 80, encourage: 40 } as const;

const PlanVoiceSchema = z.object({
  goal: z.string().default(''),
  intro: z.string().default(''),
  tasks: z
    .array(
      z.object({
        index: z.number().int().min(0),
        starter: z.string().default(''),
        encourage: z.string().default(''),
      }),
    )
    .max(8)
    .default([]),
});

function clampVoice(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max) : clean;
}

function templateTask(candidate: Candidate, index: number): DailyPlanTask {
  const starters: Record<Candidate['kind'], string> = {
    'due-error': `先把这道错题重做一遍：${candidate.question ?? candidate.title}`,
    'weak-drill': `写一句会用到「${candidate.ruleId}」的句子，贴给我批改。`,
    'curve-consolidate': `把「${candidate.ruleId}」的规则用自己的话说一遍，再看这道题哪里错了。`,
    bootstrap: '贴一句你读不懂的句子，或者一小段作文，我看完就能给你排出真正的计划。',
  };
  return {
    title: candidate.title,
    reason: candidate.reason,
    minutes: candidate.minutes,
    starter: starters[candidate.kind],
    encourage: index === 0 ? '从最容易翻车的那道开始，今天就算开张了。' : '按顺序来，别跳。',
    kind: candidate.kind,
    ruleId: candidate.ruleId,
    cardId: candidate.cardId,
  };
}

/**
 * 当日无则生成、有则原样返回（幂等：二次调用不重复生成、不重复消耗 LLM）。
 * 每日计划与对话里的 plan.request 都走这里 —— 同一个引擎，同一个老师。
 */
export async function getOrCreateDailyPlan(
  userId: string,
  lang: LangCode,
  deps: AgentDeps,
  opts?: { date?: string },
): Promise<{ plan: DailyPlan; created: boolean }> {
  const date = opts?.date ?? todayISO();
  const existing = getDailyPlan(userId, lang, date);
  if (existing) return { plan: existing, created: false };

  const profile = aggregateProfile(userId, lang);
  // daily_minutes：显式偏好优先（现在存在 LearnerStore 的档案文件里），缺省 15
  let dailyMinutes = profile.dueCards > 0 ? 15 : 10;
  let maxTasks = 5;
  // 完成率回流（§3.4）：随缘型（<40%）收紧配额别压垮，计划完成型（≥85%）多给一项
  if (profile.planCompletion7 !== null && profile.planCompletion7 < 0.4) {
    dailyMinutes = Math.max(5, Math.round(dailyMinutes * 0.7));
    maxTasks = 3;
  } else if (profile.planCompletion7 !== null && profile.planCompletion7 >= 0.85) {
    maxTasks = 6;
  }

  const pool = candidatePool(userId, lang, profile);
  const quota = assembleQuota(pool, dailyMinutes, maxTasks);

  let source: 'llm' | 'rule' = 'rule';
  let goal = quota.length > 0 ? `今天的 ${quota.reduce((sum, item) => sum + item.minutes, 0)} 分钟` : '今天先建一份底档';
  let intro = '';
  let tasks = quota.map(templateTask);

  // 候选只有 bootstrap（新用户/无数据）时，模板已经说清楚了，不值得再花一次模型调用
  const needsVoice = quota.some((item) => item.kind !== 'bootstrap');
  if (needsVoice) {
    try {
      const memory = memoryContext(userId, lang, { episodeLimit: 3 });
      const ruleIds = [...new Set(quota.map((item) => item.ruleId).filter((id): id is string => Boolean(id)))];
      // 只喂与候选知识点匹配的记忆：无关条目既占 token，也会让话术跑偏
      const relevantFacts = memory.facts
        .filter((fact) => ruleIds.some((ruleId) => fact.key.includes(ruleId) || fact.value.includes(ruleId)))
        .slice(0, 3);
      const relevantTeaching = memory.teaching
        .filter((tip) => ruleIds.some((ruleId) => tip.includes(ruleId)))
        .slice(0, 3);
      const voice = await deps.llm.json({
        system: [
          '你是外语备考教练。用户今日的练习候选已经由规则引擎选好，每项带「为什么选它」。',
          '你的任务只有三件事：一句话说清今日目标；用一两句话串起任务顺序；给每个任务写一句引导问题和一句鼓励。',
          '禁止增删或替换任务，禁止改写任务标题与理由，禁止编造用户数据。全部用中文，语气自然不夸张。',
          '「教学策略」是过去蒸馏出的、对这个学生有效的方式，编排话术时遵循它（例如「先提示后答案」「中文讲解+英文例句」）。',
          '篇幅必须克制：目标≤40字，开场≤120字，每个任务的 starter≤80字、encourage≤40字；宁短勿长。',
        ].join('\n'),
        user: JSON.stringify({
          date,
          近7日正确率: profile.acc7Overall,
          到期错题数: profile.dueCards,
          近7日计划完成率: profile.planCompletion7,
          语义记忆: relevantFacts,
          教学策略: relevantTeaching,
          candidates: quota.map((item, index) => ({ index, title: item.title, reason: item.reason, minutes: item.minutes })),
        }),
        schema: PlanVoiceSchema,
        temperature: 0.4,
        maxTokens: 1400,
        profile: 'interactive',
        tag: 'workbench.plan.voice',
      });
      // 只有模型真的贡献了话术才认 llm：空应答老实标回 rule，别把模板吹成模型编排
      let contributed = false;
      const voiceGoal = clampVoice(voice.data.goal, VOICE_LIMIT.goal);
      if (voiceGoal) {
        goal = voiceGoal;
        contributed = true;
      }
      const voiceIntro = clampVoice(voice.data.intro, VOICE_LIMIT.intro);
      if (voiceIntro) {
        intro = voiceIntro;
        contributed = true;
      }
      for (const patch of voice.data.tasks) {
        const task = tasks[patch.index];
        if (!task) continue;
        const starter = clampVoice(patch.starter, VOICE_LIMIT.starter);
        const encourage = clampVoice(patch.encourage, VOICE_LIMIT.encourage);
        if (starter) {
          task.starter = starter;
          contributed = true;
        }
        if (encourage) {
          task.encourage = encourage;
          contributed = true;
        }
      }
      if (contributed) source = 'llm';
    } catch (err) {
      // LLM 只负责说话：说不出来就模板兜底，计划照常生成
      logger.warn('计划话术生成失败，模板兜底', { userId, err: (err as Error).message });
      intro = '模型这会儿没应答，先用规则模板排好了任务 —— 内容一样，少了句人话。';
    }
  } else {
    intro = '还没有你的学习记录，先完成这张起点卡，我就能按你的薄弱项排计划。';
  }
  if (!intro) intro = '按顺序做，每项都带为什么选它的理由。';

  const plan: DailyPlan = {
    id: `plan_${date.replace(/-/g, '')}_${randomUUID().slice(0, 6)}`,
    userId,
    lang,
    date,
    goal,
    intro,
    tasks,
    source,
    createdAt: new Date().toISOString(),
  };
  const now = plan.createdAt;
  db.prepare(
    `INSERT INTO daily_plans (id, user_id, lang, date, goal, intro, tasks, source, tokens, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
  ).run(plan.id, userId, lang, date, goal, intro, JSON.stringify(tasks), source, now, now);

  recordEvent(userId, lang, 'plan.generated', { date, tasks: tasks.length, source });
  return { plan, created: true };
}

/**
 * 勾选计划任务完成（§3.4 回流）：写回 tasks JSON + plan.task.done 事件。
 * 幂等：重复勾选同一项只记一次事件。
 */
export function markPlanTaskDone(
  userId: string,
  lang: string,
  index: number,
  opts?: { date?: string },
): DailyPlan | null {
  const date = opts?.date ?? todayISO();
  const plan = getDailyPlan(userId, lang, date);
  if (!plan) return null;
  const task = plan.tasks[index];
  if (!task) return null;
  if (task.doneAt) return plan;

  task.doneAt = new Date().toISOString();
  db.prepare('UPDATE daily_plans SET tasks = ?, updated_at = ? WHERE id = ?').run(
    JSON.stringify(plan.tasks),
    task.doneAt,
    plan.id,
  );
  recordEvent(userId, plan.lang, 'plan.task.done', { date: plan.date, index, title: task.title, kind: task.kind });
  return plan;
}

// ---------------------------------------------------------------------------
// 主动提问意图（§3.5）：规则关键词先行，四类之外回落自由对话
// ---------------------------------------------------------------------------

export type IntentKind = 'plan.request' | 'practice.request' | 'explain.request' | 'progress.request';

/** 命中数计分，平手按数组顺序（计划 > 练习 > 进度 > 讲解）——问「练什么」比问「学得怎样」更可执行 */
const INTENT_KEYWORDS: Array<{ kind: IntentKind; words: string[] }> = [
  { kind: 'plan.request', words: ['练什么', '学什么', '该练', '该学', '复习什么', '今日计划', '今天的计划', '做个计划', '学习计划', '安排一下'] },
  { kind: 'practice.request', words: ['来几道', '来道', '来点', '出几道', '出题', '练一下', '练一练', '做几道', '刷题', '来一组'] },
  { kind: 'progress.request', words: ['学得怎么样', '学得如何', '最近学', '学习曲线', '正确率', '什么水平', '我的水平', '有进步', '进步了吗', '掌握情况', '薄弱'] },
  { kind: 'explain.request', words: ['为什么错', '错在哪', '哪错了', '为啥错', '讲讲', '讲解', '拆解', '怎么理解', '为什么用'] },
];

export function detectIntent(probe: string): IntentKind | null {
  const text = probe.trim();
  if (text.length < 2 || text.length > 120) return null;
  let best: { kind: IntentKind; score: number } | null = null;
  for (const entry of INTENT_KEYWORDS) {
    let score = 0;
    for (const word of entry.words) if (text.includes(word)) score += 1;
    if (score > 0 && (!best || score > best.score)) best = { kind: entry.kind, score };
  }
  return best?.kind ?? null;
}

// ---------------------------------------------------------------------------
// 意图执行：产出协议内既有的产物类型（plan-patch / quiz-set / reading-pack），
// 走标准事件流（start → step → artifact → verify → done），前端与回放零改动
// ---------------------------------------------------------------------------

const INTENT_SCENE = 'workbench/intent@0.1';

function newRunId(): string {
  return `run_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

/** 练习请求：即兴微任务，不落当日计划（§3.5 practice.request） */
function quizArtifact(userId: string, lang: string): Artifact {
  const profile = aggregateProfile(userId, lang);
  const pool = candidatePool(userId, lang, profile);
  const items = pool.slice(0, 4).map((candidate) => ({
    kind: candidate.kind,
    title: candidate.title,
    question: candidate.question ?? (candidate.kind === 'due-error' ? candidate.title : `围绕「${candidate.ruleId ?? '今天的内容'}」做一次微练`),
    hint: candidate.reason,
    answer: candidate.kind === 'due-error' ? candidate.answer ?? '' : '',
    reason: candidate.reason,
  }));
  return {
    artifactId: 'art_quiz_1',
    type: 'quiz-set',
    renderer: 'quiz-pane',
    title: '即兴微练',
    data: {
      intro: '按候选池现挑的微任务，不占用今日计划；在复习页评分会照常回流学习事件。',
      items,
      note: '错题做完到「学习闭环」页给这张卡评分，错因与调度状态才会更新。',
    },
    actions: [],
    writes: [],
  };
}

/** 讲解请求：带记忆上下文作答 —— 证据来自错题档案、到期卡片与情景记忆，LLM 不许编造 */
async function explainArtifact(userId: string, lang: LangCode, probe: string, deps: AgentDeps): Promise<Artifact> {
  const profile = await deps.store.read({ userId, lang, topN: 5 });
  const memory = memoryContext(userId, lang, { episodeLimit: 3 });
  const evidence = profile.topErrors.map((item) => `错因 ${item.ruleId}（${item.count} 次）`);
  const cards = dueErrorCards(userId, lang, 3).map((item) => `「${item.title}」—— ${item.reason}`);
  const memoryNotes = [
    ...memory.facts.map((item) => `${item.key}：${item.value}`),
    ...memory.episodes.map((item, index) => `之前（${index + 1}）：${item}`),
  ];

  let answer = '';
  let points: string[] = [];
  try {
    const voice = await deps.llm.json({
      system: [
        '你是外语老师，回答学生关于错题/知识点的提问。',
        '只能基于「学生证据」里列出的内容讲解；证据里没有的，明说「这块我还没有你的记录」，不许编造。',
        '「记忆」是这位学生过去的学习情景与画像事实，讲解时主动联系它们（比如「你上次在 XX 卡过」）。',
        '先直接回答，再给 2-4 条要点。全部用中文。',
      ].join('\n'),
      user: JSON.stringify({ 问题: probe, 学生错题证据: evidence, 到期错题: cards, 记忆: memoryNotes }),
      schema: z.object({ answer: z.string().max(2000), points: z.array(z.string().max(200)).max(6).default([]) }),
      temperature: 0.4,
      maxTokens: 1200,
      profile: 'interactive',
      tag: 'workbench.explain',
    });
    answer = voice.data.answer.trim();
    points = voice.data.points.map((item) => item.trim()).filter(Boolean);
  } catch (err) {
    logger.warn('讲解生成失败，回落错题证据', { userId, err: (err as Error).message });
    answer = '模型这会儿没应答。先把和你问题最相关的证据摆在这里：';
    points = [...evidence, ...cards, ...memoryNotes];
  }

  return {
    artifactId: 'art_explain_1',
    type: 'reading-pack',
    renderer: 'reader-pane',
    title: '讲解',
    data: {
      summary: answer,
      points,
      sections: [
        { heading: '依据的错题记录', body: [...evidence, ...cards].join('\n') || '（还没有错题记录）' },
        { heading: '用到的记忆', body: memoryNotes.join('\n') || '（还没有情景记忆）' },
      ],
    },
    actions: [],
    writes: [],
  };
}

/** 进度请求：全部数字来自聚合视图，模板直出（§3.5 progress.request）——这条连 LLM 都不用 */
function progressArtifact(userId: string, lang: string): Artifact {
  const profile = aggregateProfile(userId, lang);
  const accText = profile.acc7Overall === null ? '样本还不足（近 7 日复习少于 5 次）' : `${Math.round(profile.acc7Overall * 100)}%`;
  const weakText =
    profile.weak.length > 0
      ? profile.weak.map((item) => `${item.ruleId}（正确率 ${Math.round(item.acc * 100)}%，${item.n} 次）`).join('、')
      : '还没有稳定数据（需要 5 次以上同知识点作答）';
  const curveRows = profile.curve
    .map((point) => `${point.day.slice(5)}：复习 ${point.reviewed} 次${point.acc !== null ? ` · 正确率 ${Math.round(point.acc * 100)}%` : ''}`)
    .join('\n');

  const summary =
    profile.dueCards === 0 && profile.ability.length === 0
      ? '还没有可分析的学习记录：先做一次批改、或在复习页评几张卡，我就能说出你的曲线。'
      : `近 7 日正确率 ${accText}；到期未复习的错题 ${profile.dueCards} 张。${
          profile.weak.length > 0 ? `最需要补的是 ${weakText}。` : ''
        }`;

  return {
    artifactId: 'art_progress_1',
    type: 'reading-pack',
    renderer: 'reader-pane',
    title: '学习进度',
    data: {
      summary,
      points: [
        `到期错题：${profile.dueCards} 张`,
        `难度舒适区档位：${profile.difficultyComfort.toFixed(2)}`,
        `薄弱项：${weakText}`,
      ],
      sections: [
        { heading: '近 7 日曲线', body: curveRows || '（近 7 日没有复习记录）' },
        {
          heading: '下一步',
          body: profile.dueCards > 0 ? '先清到期错题，再按「今日计划」推进薄弱项。' : '没有到期压力，按今日计划推进即可。',
        },
      ],
    },
    actions: [],
    writes: [],
  };
}

/** 意图入口：产出标准事件流。任何失败都以 error 事件收场，不破坏 SSE 契约 */
export async function* runIntent(
  kind: IntentKind,
  req: AgentRequest,
  runtime: AgentRuntime,
): AsyncGenerator<AgentEvent> {
  const runId = newRunId();
  const startedAt = Date.now();
  const tool = `intent.${kind}`;

  yield {
    type: 'start',
    runId,
    scene: INTENT_SCENE,
    confidence: 0.85,
    steps: [tool],
    needsPreview: false,
  };
  yield { type: 'step', step: { n: 1, tool, status: 'running', ms: 0, tokens: 0, ok: true } };

  try {
    let artifact: Artifact;
    let usedTokens = 0;
    if (kind === 'plan.request') {
      const { plan } = await getOrCreateDailyPlan(req.userId, req.lang, runtime.deps);
      artifact = {
        artifactId: 'art_plan_1',
        type: 'plan-patch',
        renderer: 'plan-pane',
        title: '今日计划',
        data: {
          lang: plan.lang,
          date: plan.date,
          goal: plan.goal,
          intro: plan.intro,
          source: plan.source,
          tasks: plan.tasks,
        },
        actions: [],
        writes: [],
      };
    } else if (kind === 'practice.request') {
      artifact = quizArtifact(req.userId, req.lang);
    } else if (kind === 'explain.request') {
      artifact = await explainArtifact(req.userId, req.lang, req.query ?? req.text ?? '', runtime.deps);
    } else {
      artifact = progressArtifact(req.userId, req.lang);
    }

    yield { type: 'step', step: { n: 1, tool, status: 'done', ms: Date.now() - startedAt, tokens: usedTokens, ok: true, summary: artifact.title } };
    yield { type: 'artifact', artifact };

    const report = verify({ artifacts: [artifact], ruleIds: [], ruleHits: 0 });
    yield { type: 'verify', report };

    const run: AgentRun = AgentRunSchema.parse({
      runId,
      mode: req.mode,
      scene: INTENT_SCENE,
      lang: req.lang,
      userId: req.userId,
      input: { query: req.query, text: (req.text ?? '').slice(0, 500) },
      contextDigest: { topErrors: [], helpLevel: req.helpLevel },
      steps: [{ n: 1, tool, status: 'done', ms: Date.now() - startedAt, tokens: usedTokens, ok: true, summary: artifact.title }],
      verify: report,
      artifacts: [artifact],
      budget: { usedTokens, limit: 4000 },
      startedAt: new Date(startedAt).toISOString(),
      finishedAt: new Date().toISOString(),
      ok: true,
    });
    try {
      await runtime.deps.trace.save(run);
    } catch (err) {
      logger.warn('意图 run trace 落盘失败（不影响结果）', { runId, err: (err as Error).message });
    }

    yield { type: 'done', run };
  } catch (err) {
    logger.warn('意图执行失败', { kind, userId: req.userId, err: (err as Error).message });
    yield { type: 'step', step: { n: 1, tool, status: 'failed', ms: Date.now() - startedAt, tokens: 0, ok: false, error: (err as Error).message } };
    yield { type: 'error', message: `这个请求没跑成：${(err as Error).message}` };
  }
}
