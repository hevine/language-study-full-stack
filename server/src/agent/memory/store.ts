/**
 * 学习事件与画像的 SQLite 存储（R-006，设计文档 §2.3 / §3.4）。
 *
 * 三条铁律在这里落地：
 * 1. learning_events 是唯一事实源：append-only，只插不改，所有统计可由它重建；
 * 2. user_profiles 是聚合结果：每次重算都从事件流 + loop 复习记录推导，写坏可重跑；
 * 3. 会话落库只补「重启不丢」，不改变内存 Map 的语义与 TTL（2h 滑动过期照旧）。
 *
 * 错题调度状态刻意不在这里建模：loop_cards 已带 ease/interval/reps/lapses/due_date
 * 与 mastered 升降级，本模块直接按 SQL 读它做候选池输入，不建重复表。
 */
import { randomUUID } from 'node:crypto';
import { db } from '../../db';
import { addDays, todayISO } from '../../lib/date';
import { logger } from '../../lib/logger';
import type { SessionState } from '../session/types';

/** 与 orchestrator 的内存 TTL 一致：过期会话即使落了库也不再复活 */
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
/** 库里多留一点：过期即删会让「会话列表」类需求将来没有数据可查 */
const SESSION_DB_RETENTION_MS = 24 * 60 * 60 * 1000;

export type LearningEventType =
  | 'practice.submitted'
  | 'mistake.made'
  | 'item.reviewed'
  | 'plan.generated'
  | 'plan.task.done'
  | 'session.completed';

/** append-only 事件：统计、画像、计划的原始事实。写失败只告警，不打断主流程 */
export function recordEvent(
  userId: string,
  lang: string,
  type: LearningEventType,
  payload: Record<string, unknown>,
): void {
  try {
    db.prepare(
      'INSERT INTO learning_events (id, user_id, lang, type, payload, at) VALUES (?, ?, ?, ?, ?, ?)',
    ).run(randomUUID(), userId, lang, type, JSON.stringify(payload), new Date().toISOString());
  } catch (err) {
    logger.warn('learning_event 写入失败（不影响主流程）', {
      userId,
      type,
      err: (err as Error).message,
    });
  }
}

// ---------------------------------------------------------------------------
// 画像聚合：能力矩阵 / 曲线 / 难度舒适区（设计文档 §2.2）
// ---------------------------------------------------------------------------

export interface RuleAbility {
  ruleId: string;
  /** 计入统计的作答次数（复习评分 + 显式错因事件） */
  n: number;
  correct: number;
  /** 近处权重高的正确率：半衰期 14 天的指数加权 */
  acc: number;
  /** 近 7 日未加权正确率；样本不足时为 null */
  acc7: number | null;
  lastSeenAt: string;
}

export interface DayCurvePoint {
  day: string;
  reviewed: number;
  correct: number;
  acc: number | null;
}

export interface ProfileSnapshot {
  userId: string;
  lang: string;
  ability: RuleAbility[];
  /** 薄弱项：acc < 0.65 且 n >= 5，按 acc 升序 */
  weak: RuleAbility[];
  curve: DayCurvePoint[];
  acc7Overall: number | null;
  difficultyComfort: number;
  /** 到期未复习的错题卡数（读 loop_cards） */
  dueCards: number;
  /** 近 7 日计划完成率（null = 没有可算的计划）；计划完成型/随缘型影响次日配额（§3.4） */
  planCompletion7: number | null;
  updatedAt: string;
}

const WEAK_ACC = 0.65;
const WEAK_MIN_N = 5;
const HALF_LIFE_DAYS = 14;

function recencyWeight(atIso: string, nowMs: number): number {
  const ageDays = Math.max(0, (nowMs - new Date(atIso).getTime()) / 86_400_000);
  return Math.pow(0.5, ageDays / HALF_LIFE_DAYS);
}

/**
 * 能力矩阵按 ruleId 聚合，数据来自两处（都按语种过滤，跨语种不互染）：
 * - loop_card_events ⋈ loop_cards：复习评分，grade>=2 记为对（既有历史，最重要的样本）；
 * - learning_events 的 mistake.made：显式错因事件，一律记为错。
 */
function abilityByRule(userId: string, lang: string): RuleAbility[] {
  const nowMs = Date.now();
  interface Acc {
    n: number;
    correct: number;
    wSum: number;
    wCorrect: number;
    n7: number;
    correct7: number;
    lastSeenAt: string;
  }
  const map = new Map<string, Acc>();
  const touch = (ruleId: string): Acc => {
    let item = map.get(ruleId);
    if (!item) {
      item = { n: 0, correct: 0, wSum: 0, wCorrect: 0, n7: 0, correct7: 0, lastSeenAt: '' };
      map.set(ruleId, item);
    }
    return item;
  };
  const grade = (ruleId: string, isCorrect: boolean, at: string) => {
    const item = touch(ruleId);
    const weight = recencyWeight(at, nowMs);
    item.n += 1;
    if (isCorrect) item.correct += 1;
    item.wSum += weight;
    if (isCorrect) item.wCorrect += weight;
    if (at >= addDays(todayISO(), -7)) {
      item.n7 += 1;
      if (isCorrect) item.correct7 += 1;
    }
    if (at > item.lastSeenAt) item.lastSeenAt = at;
  };

  try {
    const rows = db
      .prepare(
        `SELECT c.rule_id AS ruleId, e.grade AS grade, e.at AS at
         FROM loop_card_events e
         JOIN loop_cards c ON c.id = e.card_id
         WHERE c.user_id = ? AND c.lang = ? AND c.rule_id IS NOT NULL`,
      )
      .all(userId, lang) as Array<{ ruleId: string; grade: number; at: string }>;
    for (const row of rows) grade(row.ruleId, row.grade >= 2, row.at);
  } catch (err) {
    logger.warn('loop 复习事件聚合失败（按空数据继续）', { err: (err as Error).message });
  }

  try {
    const mistakes = db
      .prepare(
        `SELECT payload, at FROM learning_events
         WHERE user_id = ? AND lang = ? AND type = 'mistake.made'`,
      )
      .all(userId, lang) as Array<{ payload: string; at: string }>;
    for (const row of mistakes) {
      const payload = safeJson(row.payload) as { ruleIds?: string[] };
      for (const ruleId of payload.ruleIds ?? []) grade(ruleId, false, row.at);
    }
  } catch {
    // learning_events 可能还没有行，正常
  }

  return [...map.entries()]
    .map(([ruleId, item]) => ({
      ruleId,
      n: item.n,
      correct: item.correct,
      acc: item.wSum > 0 ? item.wCorrect / item.wSum : 0,
      acc7: item.n7 >= 3 ? item.correct7 / item.n7 : null,
      lastSeenAt: item.lastSeenAt,
    }))
    .sort((a, b) => a.acc - b.acc);
}

function dayCurve(userId: string, lang: string): DayCurvePoint[] {
  const from = addDays(todayISO(), -6);
  const rows = db
    .prepare(
      `SELECT substr(at, 1, 10) AS day, type, payload FROM learning_events
       WHERE user_id = ? AND lang = ? AND at >= ? ORDER BY at ASC`,
    )
    .all(userId, lang, `${from}T00:00:00`) as Array<{ day: string; type: string; payload: string }>;

  const byDay = new Map<string, { reviewed: number; correct: number }>();
  const touch = (day: string) => {
    let item = byDay.get(day);
    if (!item) {
      item = { reviewed: 0, correct: 0 };
      byDay.set(day, item);
    }
    return item;
  };
  for (const row of rows) {
    if (row.type !== 'item.reviewed') continue;
    const payload = safeJson(row.payload) as { grade?: number };
    const item = touch(row.day);
    item.reviewed += 1;
    if ((payload.grade ?? 0) >= 2) item.correct += 1;
  }

  const points: DayCurvePoint[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const day = addDays(todayISO(), -i);
    const item = byDay.get(day);
    points.push({
      day,
      reviewed: item?.reviewed ?? 0,
      correct: item?.correct ?? 0,
      acc: item && item.reviewed >= 3 ? item.correct / item.reviewed : null,
    });
  }
  return points;
}

function dueErrorCardCount(userId: string, lang: string): number {
  try {
    const row = db
      .prepare(
        `SELECT COUNT(*) AS n FROM loop_cards
         WHERE user_id = ? AND lang = ? AND status = 'active' AND kind = 'error' AND due_date <= ?`,
      )
      .get(userId, lang, todayISO()) as { n: number };
    return row.n;
  } catch {
    return 0;
  }
}

/**
 * 近 7 日计划完成率（§3.4）：daily_plans 任务里带 doneAt 的比例，按任务数加权。
 * 没生成过计划或还没勾过 → 也能算（全 0），只有「从未生成计划」才返回 null。
 */
export function planCompletion7(userId: string): number | null {
  const rows = db
    .prepare('SELECT tasks FROM daily_plans WHERE user_id = ? AND date >= ?')
    .all(userId, addDays(todayISO(), -6)) as Array<{ tasks: string }>;
  let planned = 0;
  let done = 0;
  for (const row of rows) {
    const tasks = safeJson(row.tasks);
    if (!Array.isArray(tasks)) continue;
    for (const task of tasks as Array<{ doneAt?: string }>) {
      planned += 1;
      if (task?.doneAt) done += 1;
    }
  }
  return planned > 0 ? done / planned : null;
}

function safeJson(text: string): Record<string, unknown> {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/**
 * 重算画像并落 user_profiles（幂等：随时可由事件流重建）。
 * 难度舒适区：近 7 日 acc > 0.85 上调一档、< 0.5 下调（设计文档 §3.1 曲线推进），
 * 步长 0.05，夹在 [0.3, 0.9] —— 首次没有数据时维持默认 0.6。
 */
export function aggregateProfile(userId: string, lang: string): ProfileSnapshot {
  const ability = abilityByRule(userId, lang);
  const curve = dayCurve(userId, lang);
  const reviewed7 = curve.reduce((sum, p) => sum + p.reviewed, 0);
  const correct7 = curve.reduce((sum, p) => sum + p.correct, 0);
  const acc7 = reviewed7 >= 5 ? correct7 / reviewed7 : null;
  const completion7 = planCompletion7(userId);

  const existing = db
    .prepare('SELECT difficulty_comfort FROM user_profiles WHERE user_id = ? AND lang = ?')
    .get(userId, lang) as { difficulty_comfort: number } | undefined;
  let comfort = existing?.difficulty_comfort ?? 0.6;
  if (acc7 !== null) {
    if (acc7 > 0.85) comfort = Math.min(0.9, comfort + 0.05);
    else if (acc7 < 0.5) comfort = Math.max(0.3, comfort - 0.05);
  }

  const snapshot: ProfileSnapshot = {
    userId,
    lang,
    ability,
    weak: ability.filter((item) => item.acc < WEAK_ACC && item.n >= WEAK_MIN_N).slice(0, 3),
    curve,
    acc7Overall: acc7,
    difficultyComfort: Math.round(comfort * 100) / 100,
    dueCards: dueErrorCardCount(userId, lang),
    planCompletion7: completion7,
    updatedAt: new Date().toISOString(),
  };

  db.prepare(
    `INSERT INTO user_profiles (user_id, lang, ability_matrix, level_estimate, pace, difficulty_comfort, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, lang) DO UPDATE SET
       ability_matrix = excluded.ability_matrix,
       difficulty_comfort = excluded.difficulty_comfort,
       updated_at = excluded.updated_at`,
  ).run(
    userId,
    lang,
    JSON.stringify(Object.fromEntries(ability.map((item) => [item.ruleId, { acc: Number(item.acc.toFixed(3)), n: item.n }]))),
    JSON.stringify({ basis: '近7日正确率+复习难度分布', acc7: acc7, dueCards: snapshot.dueCards, planCompletion7: completion7 }),
    JSON.stringify({ curve: curve.map((p) => ({ day: p.day, reviewed: p.reviewed })) }),
    snapshot.difficultyComfort,
    snapshot.updatedAt,
  );

  return snapshot;
}

// ---------------------------------------------------------------------------
// 会话落库：重启不丢（P1 验收②）
// ---------------------------------------------------------------------------

interface StoredSessionState {
  tasks: SessionState['tasks'];
  sharedBag: SessionState['sharedBag'];
  startedAt: string;
  lastActiveAt: number;
}

/** 内存与库双写：enqueue / run / getSession 的每次状态变化后调用 */
export function saveSession(state: SessionState): void {
  const stored: StoredSessionState = {
    tasks: state.tasks,
    sharedBag: state.sharedBag,
    startedAt: state.startedAt,
    lastActiveAt: state.lastActiveAt,
  };
  const nowIso = new Date().toISOString();
  try {
    db.prepare(
      `INSERT INTO agent_sessions (session_id, user_id, lang, state, created_at, last_active_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(session_id) DO UPDATE SET
         state = excluded.state,
         last_active_at = excluded.last_active_at`,
    ).run(state.sessionId, state.userId, state.lang, JSON.stringify(stored), nowIso, nowIso);
    // 顺手清掉一天前的死会话，别让表只增不减
    db.prepare('DELETE FROM agent_sessions WHERE last_active_at < ?').run(
      new Date(Date.now() - SESSION_DB_RETENTION_MS).toISOString(),
    );
  } catch (err) {
    logger.warn('会话落库失败（内存会话不受影响）', {
      sessionId: state.sessionId,
      err: (err as Error).message,
    });
  }
}

/** 内存未命中时从库恢复；过期或非本人一律按不存在处理（不泄露存在性） */
export function loadSession(sessionId: string, userId: string): SessionState | null {
  try {
    const row = db
      .prepare('SELECT * FROM agent_sessions WHERE session_id = ?')
      .get(sessionId) as
      | { session_id: string; user_id: string; lang: string; state: string; last_active_at: string }
      | undefined;
    if (!row || row.user_id !== userId) return null;
    const stored = safeJson(row.state) as Partial<StoredSessionState>;
    const lastActiveAt = typeof stored.lastActiveAt === 'number' ? stored.lastActiveAt : new Date(row.last_active_at).getTime();
    if (Number.isNaN(lastActiveAt) || Date.now() - lastActiveAt > SESSION_TTL_MS) return null;
    return {
      sessionId: row.session_id,
      userId: row.user_id,
      lang: row.lang as SessionState['lang'],
      tasks: Array.isArray(stored.tasks) ? stored.tasks : [],
      sharedBag: stored.sharedBag && typeof stored.sharedBag === 'object' ? stored.sharedBag : {},
      startedAt: stored.startedAt ?? row.last_active_at,
      lastActiveAt,
    };
  } catch (err) {
    logger.warn('会话恢复失败', { sessionId, err: (err as Error).message });
    return null;
  }
}
