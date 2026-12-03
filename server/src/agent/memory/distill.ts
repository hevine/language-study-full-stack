/**
 * 记忆蒸馏（R-007，设计文档 §5）—— Agent 记忆的「睡眠整理」。
 *
 * 四层记忆在这里闭环：
 * - 情景层：会话结束异步 LLM 摘要 → memory_episodes（失败回落模板摘要，时间线不缺账）；
 * - 语义层：蒸馏 job 读近期 episode + 旧事实，LLM 只提建议，**确定性合并规则**执行：
 *   同键同值 → confidence +0.1；同键冲突 → 以新替旧、confidence 重置 0.5；90 天未命中 → 归档（遗忘）；
 * - 程序层：教学策略同规则并入 teaching_style，由 profile.read 注入各场景 prompt；
 * - 透出：memorySnapshot 供设置页「AI 记忆」面板 —— 用户看得见、删得掉，个性化才敢用。
 *
 * 与铁律一致：蒸馏绝不许 LLM 直接改写画像；没有 LLM（demo 模式）时摘要走模板、蒸馏直接跳过。
 */
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { db } from '../../db';
import { logger } from '../../lib/logger';
import type { AgentDeps } from '../ports';
import type { SessionState } from '../session/types';

export interface SemanticFact {
  key: string;
  value: string;
  confidence: number;
  basis: string;
  updatedAt: string;
}

export interface TeachingStrategy {
  strategy: string;
  evidence: string;
  confidence: number;
  updatedAt: string;
}

export interface EpisodeRow {
  id: string;
  summary: string;
  topics: string[];
  createdAt: string;
  sessionId: string | null;
}

export interface MemorySnapshot {
  semantic: SemanticFact[];
  teaching: TeachingStrategy[];
  episodes: EpisodeRow[];
  /** 近 7 日计划完成率（null = 没有可算的计划）；与语义记忆一起透出，画像变化可解释 */
  planCompletion7: number | null;
  lastDistillAt: string | null;
}

const SEMANTIC_CAP = 20;
const TEACHING_CAP = 8;
/** 蒸馏每天至多一次（设计文档 §5.1：每日首次会话前） */
const DISTILL_COOLDOWN_MS = 20 * 60 * 60 * 1000;

// ---------------------------------------------------------------------------
// 基础读写
// ---------------------------------------------------------------------------

function parseJsonArray(text: string | null | undefined): unknown[] {
  if (!text) return [];
  try {
    const value = JSON.parse(text) as unknown;
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function readSemantic(userId: string, lang: string): { semantic: SemanticFact[]; teaching: TeachingStrategy[]; pace: Record<string, unknown> } {
  const row = db
    .prepare('SELECT semantic, teaching_style, pace FROM user_profiles WHERE user_id = ? AND lang = ?')
    .get(userId, lang) as { semantic: string; teaching_style: string; pace: string } | undefined;
  const semantic = parseJsonArray(row?.semantic) as SemanticFact[];
  const teaching = parseJsonArray(row?.teaching_style) as TeachingStrategy[];
  const pace = row?.pace ? safeParse(row.pace) : {};
  return { semantic, teaching, pace };
}

function safeParse(text: string): Record<string, unknown> {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function writeSemantic(
  userId: string,
  lang: string,
  semantic: SemanticFact[],
  teaching: TeachingStrategy[],
  pacePatch?: Record<string, unknown>,
): void {
  const current = db
    .prepare('SELECT pace FROM user_profiles WHERE user_id = ? AND lang = ?')
    .get(userId, lang) as { pace: string } | undefined;
  const pace = current?.pace ? safeParse(current.pace) : {};
  const nextPace = pacePatch ? { ...pace, ...pacePatch } : pace;
  // upsert：画像行可能还没被 aggregateProfile 建出来（会话先于任何计划/候选池调用）
  db.prepare(
    `INSERT INTO user_profiles (user_id, lang, ability_matrix, level_estimate, pace, difficulty_comfort, semantic, teaching_style, updated_at)
     VALUES (?, ?, '{}', '{}', ?, 0.6, ?, ?, ?)
     ON CONFLICT(user_id, lang) DO UPDATE SET
       semantic = excluded.semantic,
       teaching_style = excluded.teaching_style,
       pace = excluded.pace,
       updated_at = excluded.updated_at`,
  ).run(userId, lang, JSON.stringify(nextPace), JSON.stringify(semantic), JSON.stringify(teaching), new Date().toISOString());
}

function rowToEpisode(row: { id: string; summary: string; topics: string; created_at: string; session_id: string | null }): EpisodeRow {
  const topics = parseJsonArray(row.topics) as string[];
  return { id: row.id, summary: row.summary, topics, createdAt: row.created_at, sessionId: row.session_id };
}

export function readEpisodes(userId: string, lang: string, opts?: { limit?: number; since?: string }): EpisodeRow[] {
  const limit = opts?.limit ?? 20;
  const rows = (
    opts?.since
      ? db
          .prepare(
            `SELECT id, summary, topics, created_at, session_id FROM memory_episodes
             WHERE user_id = ? AND lang = ? AND archived = 0 AND created_at > ? ORDER BY created_at DESC LIMIT ?`,
          )
          .all(userId, lang, opts.since, limit)
      : db
          .prepare(
            `SELECT id, summary, topics, created_at, session_id FROM memory_episodes
             WHERE user_id = ? AND lang = ? AND archived = 0 ORDER BY created_at DESC LIMIT ?`,
          )
          .all(userId, lang, limit)
  ) as Array<{ id: string; summary: string; topics: string; created_at: string; session_id: string | null }>;
  return rows.map(rowToEpisode);
}

function insertEpisode(userId: string, lang: string, sessionId: string | null, summary: string, topics: string[]): void {
  db.prepare(
    `INSERT INTO memory_episodes (id, user_id, lang, session_id, summary, topics, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(randomUUID(), userId, lang, sessionId, summary, JSON.stringify(topics), new Date().toISOString());
}

/** 90 天未命中的 episode 归档（设计文档 §5.1 遗忘机制）：不物理删除，可查证 */
function archiveOldEpisodes(userId: string): number {
  const result = db
    .prepare(
      `UPDATE memory_episodes SET archived = 1
       WHERE user_id = ? AND archived = 0 AND created_at < ?`,
    )
    .run(userId, new Date(Date.now() - 90 * 86_400_000).toISOString());
  return result.changes;
}

// ---------------------------------------------------------------------------
// 情景层：会话结束异步摘要（不阻塞响应）
// ---------------------------------------------------------------------------

/**
 * 模型偶尔不守约：中文键名（「摘要」「主题词」）、topics 给成字符串、facts 给成对象。
 * 与其指望每次重试都碰上乖模型，不如在 schema 前做一次键名与形态归一 —— 归一不了再按失败兜底。
 */
function asRecord(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

function asStringArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.filter((item): item is string => typeof item === 'string');
  if (typeof raw === 'string') {
    return raw
      .split(/[、,，;；\s]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function pickString(raw: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === 'string' && value.trim()) return value;
  }
  return '';
}

function normalizeEpisodeVoice(raw: unknown): unknown {
  const data = asRecord(raw);
  return {
    summary: pickString(data, ['summary', '摘要', '总结', 'text']),
    topics: asStringArray(data.topics ?? data['主题词'] ?? data['主题'] ?? data['keywords']),
  };
}

function normalizeDistillProposal(raw: unknown): unknown {
  const data = asRecord(raw);
  let facts: unknown = data.facts ?? data['事实'] ?? data['语义记忆'] ?? [];
  if (facts && typeof facts === 'object' && !Array.isArray(facts)) {
    // 模型把 facts 给成了 {key: value} 对象 —— 摊平成数组
    facts = Object.entries(facts as Record<string, unknown>).map(([key, value]) => ({
      key,
      value: typeof value === 'string' ? value : JSON.stringify(value),
      note: '',
    }));
  }
  let teaching: unknown = data.teaching ?? data['教学策略'] ?? data['策略'] ?? [];
  if (teaching && typeof teaching === 'object' && !Array.isArray(teaching)) {
    teaching = Object.entries(teaching as Record<string, unknown>).map(([strategy, evidence]) => ({
      strategy,
      evidence: typeof evidence === 'string' ? evidence : '',
    }));
  }
  return {
    facts,
    removeKeys: asStringArray(data.removeKeys ?? data['移除'] ?? data['过时']),
    teaching,
  };
}

const EpisodeVoiceSchema = z.preprocess(
  normalizeEpisodeVoice,
  z.object({
    summary: z.string().max(300),
    topics: z.array(z.string().max(40)).max(5).default([]),
  }),
);

interface SessionFacts {
  userId: string;
  lang: string;
  sessionId: string;
  scenes: string[];
  okCount: number;
  failCount: number;
  artifacts: string[];
  errors: string[];
}

/** 只提取同步事实，LLM 与落库在后台跑：SSE 已结束，绝不能让摘要拖住响应。
 *  返回 Promise 是为了让调用方能在「摘要落库后」再触发蒸馏（新 episode 才值得蒸馏）；
 *  调用方 fire-and-forget，不 await。 */
export function summarizeSession(state: SessionState, deps: AgentDeps): Promise<void> {
  const facts: SessionFacts = {
    userId: state.userId,
    lang: state.lang,
    sessionId: state.sessionId,
    scenes: [...new Set(state.tasks.map((task) => task.sceneId).filter(Boolean))],
    okCount: state.tasks.filter((task) => task.status === 'done').length,
    failCount: state.tasks.filter((task) => task.status === 'failed').length,
    artifacts: state.tasks.flatMap((task) => (task.result?.artifacts ?? []).map((art) => art.title)).slice(0, 6),
    errors: state.tasks.filter((task) => task.error).map((task) => task.error!.slice(0, 80)).slice(0, 3),
  };
  if (facts.scenes.length === 0 && facts.artifacts.length === 0) return Promise.resolve();

  return (async () => {
    let summary = '';
    let topics: string[] = [];
    try {
      const voice = await deps.llm.json({
        system: [
          '你记录学生的学习情景，供后续教学回忆。用中文写一句不超过 80 字的摘要：做了什么、产出什么、卡在哪。',
          '再给 2-5 个主题词（如：长难句、虚拟语气、口语流利度）。禁止编造没发生的事。',
          '输出 JSON 的键名必须用英文：{"summary": "...", "topics": ["..."]}。',
        ].join('\n'),
        user: JSON.stringify({
          场景: facts.scenes,
          成功: facts.okCount,
          失败: facts.failCount,
          产物: facts.artifacts,
          错误: facts.errors,
        }),
        schema: EpisodeVoiceSchema,
        temperature: 0.3,
        maxTokens: 400,
        profile: 'interactive',
        tag: 'workbench.episode',
      });
      summary = voice.data.summary.trim();
      topics = voice.data.topics.map((item) => item.trim()).filter(Boolean);
    } catch (err) {
      logger.warn('情景摘要 LLM 失败，模板兜底', { sessionId: facts.sessionId, err: (err as Error).message });
    }
    if (!summary) {
      summary = `练习 ${facts.okCount} 次、失败 ${facts.failCount} 次；产出：${facts.artifacts.join('、') || '无'}${
        facts.errors.length ? `；卡在：${facts.errors[0]}` : ''
      }`;
      topics = facts.scenes;
    }
    try {
      insertEpisode(facts.userId, facts.lang, facts.sessionId, summary, topics);
    } catch (err) {
      logger.warn('情景摘要落库失败', { sessionId: facts.sessionId, err: (err as Error).message });
    }
  })();
}

// ---------------------------------------------------------------------------
// 蒸馏 job：LLM 提议 → 确定性合并
// ---------------------------------------------------------------------------

const DistillProposalSchema = z.preprocess(
  normalizeDistillProposal,
  z.object({
    facts: z
      .array(
        z.object({
          key: z.string().max(60),
          value: z.string().max(200),
          note: z.string().max(200).default(''),
        }),
      )
      .max(8)
      .default([]),
    removeKeys: z.array(z.string().max(60)).max(8).default([]),
    teaching: z
      .array(z.object({ strategy: z.string().max(120), evidence: z.string().max(160).default('') }))
      .max(4)
      .default([]),
  }),
);

/** 进程内锁：同一用户同一语种的蒸馏不并发（单进程足够，SQLite 写也不并发） */
const distilling = new Set<string>();

export function distillIfNeeded(userId: string, lang: string, deps: AgentDeps): void {
  const lockKey = `${userId}:${lang}`;
  if (distilling.has(lockKey)) return;

  void (async () => {
    distilling.add(lockKey);
    try {
      const { semantic, teaching, pace } = readSemantic(userId, lang);
      const lastDistillAt = typeof pace.lastDistillAt === 'string' ? pace.lastDistillAt : null;
      // 每天至多一次；当天没有新 episode 也不空转
      if (lastDistillAt && Date.now() - new Date(lastDistillAt).getTime() < DISTILL_COOLDOWN_MS) return;
      const fresh = readEpisodes(userId, lang, { limit: 20, since: lastDistillAt ?? undefined });
      if (fresh.length === 0) return;

      const old = readEpisodes(userId, lang, { limit: 3 });
      const basis = `episode ${fresh.length} 条（${fresh[fresh.length - 1].createdAt.slice(0, 10)} ~ ${fresh[0].createdAt.slice(0, 10)}）`;
      let proposal: z.infer<typeof DistillProposalSchema> | null = null;
      try {
        const voice = await deps.llm.json({
          system: [
            '你从学习情景记录里提炼「稳定事实」与「教学策略」建议，供确定性规则合并进学习者画像。',
            '只允许从情景记录里归纳，禁止编造。facts 的 key 用简短名词（如：目标考试、薄弱项、兴趣话题），value 一句话。',
            'removeKeys 只列旧事实里已经明显过时的 key。teaching 是「对该学生怎么教更有效」的一条具体策略。',
            '输出 JSON 的键名必须用英文：{"facts": [{"key": "...", "value": "...", "note": ""}], "removeKeys": [], "teaching": [{"strategy": "...", "evidence": ""}]}。',
          ].join('\n'),
          user: JSON.stringify({
            近期情景: fresh.slice(0, 10).map((item) => ({ at: item.createdAt.slice(0, 10), summary: item.summary, topics: item.topics })),
            现有语义记忆: semantic.map((item) => ({ key: item.key, value: item.value, confidence: item.confidence })),
            现有教学策略: teaching.map((item) => item.strategy),
            最近关注: old.map((item) => item.summary),
          }),
          schema: DistillProposalSchema,
          temperature: 0.3,
          maxTokens: 900,
          profile: 'interactive',
          tag: 'workbench.distill',
        });
        proposal = DistillProposalSchema.parse(voice.data);
      } catch (err) {
        logger.warn('蒸馏提议失败，本轮跳过（画像保持不变）', { userId, err: (err as Error).message });
        return;
      }
      if (!proposal) return;

      // —— 确定性合并：LLM 的建议在这里被规则裁决（设计文档 §5.1）——
      // LLM 措辞每次都会漂移，「同键」的事实若按字符串全等判会永远走「冲突重置」，
      // 置信度累积就形同虚设。这里用归一化 + 子串包含判「实质同一事实」：
      // 包含判定天然防语义反转（「喜欢中文讲解」≠「不喜欢中文讲解」，后者不是前者的子串）。
      const norm = (text: string) => text.replace(/[\s，。；、,.!?！？'"'"'「」『』（）()：:·]+/g, '');
      const sameFact = (a: string, b: string) => {
        const x = norm(a);
        const y = norm(b);
        if (x.length < 4 || y.length < 4) return false;
        return x === y || x.includes(y) || y.includes(x);
      };
      const now = new Date().toISOString();
      const nextSemantic: SemanticFact[] = [...semantic];
      for (const fact of proposal.facts) {
        const key = fact.key.trim();
        const value = fact.value.trim();
        if (!key || !value) continue;
        const existing = nextSemantic.find((item) => item.key === key);
        if (!existing) {
          nextSemantic.push({ key, value, confidence: 0.5, basis, updatedAt: now });
        } else if (sameFact(existing.value, value)) {
          existing.confidence = Math.min(0.95, existing.confidence + 0.1);
          existing.updatedAt = now;
        } else {
          // 冲突：以新替旧，confidence 重置 —— 新证据没有被旧结论污染
          existing.value = value;
          existing.confidence = 0.5;
          existing.basis = fact.note.trim() || basis;
          existing.updatedAt = now;
        }
      }
      for (const key of proposal.removeKeys) {
        const index = nextSemantic.findIndex((item) => item.key === key.trim());
        if (index >= 0) nextSemantic.splice(index, 1);
      }
      const nextTeaching: TeachingStrategy[] = [...teaching];
      for (const item of proposal.teaching) {
        const strategy = item.strategy.trim();
        if (!strategy) continue;
        const existing = nextTeaching.find((item2) => sameFact(item2.strategy, strategy));
        if (existing) {
          existing.confidence = Math.min(0.95, existing.confidence + 0.1);
          existing.updatedAt = now;
        } else {
          nextTeaching.push({ strategy, evidence: item.evidence.trim() || basis, confidence: 0.5, updatedAt: now });
        }
      }
      nextSemantic.sort((a, b) => b.confidence - a.confidence);
      nextSemantic.splice(SEMANTIC_CAP);
      nextTeaching.sort((a, b) => b.confidence - a.confidence);
      nextTeaching.splice(TEACHING_CAP);

      const archived = archiveOldEpisodes(userId);
      writeSemantic(userId, lang, nextSemantic, nextTeaching, { lastDistillAt: now });
      logger.info('memory distilled', {
        userId,
        lang,
        facts: nextSemantic.length,
        teaching: nextTeaching.length,
        episodesBasis: fresh.length,
        archived,
      });
    } catch (err) {
      logger.warn('蒸馏 job 异常（不影响会话）', { userId, err: (err as Error).message });
    } finally {
      distilling.delete(lockKey);
    }
  })();
}

// ---------------------------------------------------------------------------
// 透出与主权：面板可查可删（设计文档 §5.3）
// ---------------------------------------------------------------------------

export function memorySnapshot(userId: string, lang: string, planCompletion7: number | null): MemorySnapshot {
  const { semantic, teaching, pace } = readSemantic(userId, lang);
  return {
    semantic,
    teaching,
    episodes: readEpisodes(userId, lang, { limit: 20 }),
    planCompletion7,
    lastDistillAt: typeof pace.lastDistillAt === 'string' ? pace.lastDistillAt : null,
  };
}

export function deleteSemanticFact(userId: string, lang: string, key: string): boolean {
  const { semantic, teaching } = readSemantic(userId, lang);
  const next = semantic.filter((item) => item.key !== key);
  if (next.length === semantic.length) return false;
  writeSemantic(userId, lang, next, teaching);
  return true;
}

/** 清空情景记忆：物理删除（用户主权），语义记忆不动 */
export function clearEpisodes(userId: string, lang: string): number {
  const result = db
    .prepare('DELETE FROM memory_episodes WHERE user_id = ? AND lang = ? AND archived = 0')
    .run(userId, lang);
  return result.changes;
}

export function deleteEpisode(userId: string, lang: string, id: string): boolean {
  const result = db
    .prepare('DELETE FROM memory_episodes WHERE user_id = ? AND lang = ? AND id = ?')
    .run(userId, lang, id);
  return result.changes > 0;
}

/** 蒸馏与最近 episode 的紧凑版：给 explain / 话术生成做记忆上下文（§3.5 / §5.2） */
export function memoryContext(userId: string, lang: string, opts?: { episodeLimit?: number }): {
  facts: Array<{ key: string; value: string; confidence: number }>;
  teaching: string[];
  episodes: string[];
} {
  const { semantic, teaching } = readSemantic(userId, lang);
  const episodes = readEpisodes(userId, lang, { limit: opts?.episodeLimit ?? 3 }).map((item) => item.summary);
  return {
    facts: semantic.slice(0, 5).map((item) => ({ key: item.key, value: item.value, confidence: Number(item.confidence.toFixed(2)) })),
    teaching: teaching.slice(0, 3).map((item) => item.strategy),
    episodes,
  };
}
