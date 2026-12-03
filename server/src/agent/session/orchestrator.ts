/**
 * Session Orchestrator：在 runAgent 之上编排多任务。
 *
 * 一个 session 可包含多个不同场景的 task，按队列顺序执行。
 * sharedBag 跨 task 持久化——前序 task 的 profile.read 结果可以被后续 task 复用。
 *
 * 并发策略：同 session 内顺序执行（共享 bag + LLM token 预算）。
 * 不同 session 可并发。
 */
import { randomUUID } from 'node:crypto';
import { NotFoundError } from '../../lib/errors';
import { logger } from '../../lib/logger';
import type { AgentRuntime } from '../core';
import { runAgent, type AgentEvent } from '../core';
import { loadSession, recordEvent, saveSession } from '../memory/store';
import { distillIfNeeded, summarizeSession } from '../memory/distill';
import { routeMulti } from '../core/router';
import type { Bag, LangCode } from '../types';
import type { SessionEvent, SessionState, SessionTask } from './types';

const sessions = new Map<string, SessionState>();

/**
 * 会话是纯内存对象：无活动 2 小时即清掉（评审 M-2）。
 * 之前只增不减，长驻进程会被废弃会话慢慢吃光内存。
 * 滑动过期：enqueue / run / getSession 都刷新 lastActiveAt，正在用的会话不会被清。
 */
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

function sweepExpiredSessions(): void {
  const now = Date.now();
  for (const [id, state] of sessions) {
    if (now - state.lastActiveAt > SESSION_TTL_MS) sessions.delete(id);
  }
}
const sessionSweeper = setInterval(sweepExpiredSessions, 10 * 60 * 1000);
sessionSweeper.unref();

function newTaskId(): string {
  return `task_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export class SessionOrchestrator {
  constructor(private runtime: AgentRuntime) {}

  createSession(userId: string, lang: LangCode): string {
    sweepExpiredSessions();
    const sessionId = `sess_${randomUUID().slice(0, 12)}`;
    const state: SessionState = {
      sessionId,
      userId,
      lang,
      tasks: [],
      sharedBag: {},
      startedAt: new Date().toISOString(),
      lastActiveAt: Date.now(),
    };
    sessions.set(sessionId, state);
    saveSession(state);
    // 蒸馏触发（设计文档 §5.1：每日首次会话前）：异步、每日至多一次、无新 episode 不空转
    try {
      distillIfNeeded(userId, lang, this.runtime.deps);
    } catch {
      /* 蒸馏绝不影响会话创建 */
    }
    logger.info('session created', { sessionId, userId, lang });
    return sessionId;
  }

  /**
   * 归属校验（评审 M-2）：session 只对创建它的用户可见。
   * 不存在的与别人的统一按「不存在」返回，避免暴露会话是否存在。
   * 内存未命中时从库恢复（会话落库，R-006）：重启后未过期会话照常可用。
   */
  private requireOwned(sessionId: string, userId: string): SessionState {
    sweepExpiredSessions();
    const state = this.resolveState(sessionId, userId);
    if (!state) throw new NotFoundError('会话不存在或已过期');
    return state;
  }

  /** 内存 → 库 的两级查找；从库恢复后重新挂进内存 Map 并刷新滑动 TTL */
  private resolveState(sessionId: string, userId: string): SessionState | null {
    const hit = sessions.get(sessionId);
    if (hit && hit.userId === userId) {
      hit.lastActiveAt = Date.now();
      return hit;
    }
    const restored = loadSession(sessionId, userId);
    if (!restored) return null;
    restored.lastActiveAt = Date.now();
    sessions.set(sessionId, restored);
    return restored;
  }

  /** 将输入加入队列；routeMulti 可能产生多个 task */
  enqueue(userId: string, sessionId: string, input: {
    query?: string;
    text?: string;
    mode?: 'ask' | 'craft' | 'coach';
    scene?: string;
    exam?: string;
    articleId?: string;
    helpLevel?: string;
    audioRef?: string;
  }): string[] {
    const state = this.requireOwned(sessionId, userId);

    const mode = input.mode ?? 'craft';

    // 如果有 audioRef，强制走 speaking-practice
    if (input.audioRef) {
      const taskId = newTaskId();
      state.tasks.push({
        id: taskId,
        sceneId: 'speaking-practice',
        status: 'queued',
        request: {
          userId: state.userId,
          lang: state.lang,
          mode: mode as 'ask' | 'craft' | 'coach',
          text: input.audioRef,
          scene: 'speaking-practice',
          exam: input.exam,
        },
      });
      saveSession(state);
      return [taskId];
    }

    // 显式指定场景时直接入队
    if (input.scene) {
      const taskId = newTaskId();
      state.tasks.push({
        id: taskId,
        sceneId: input.scene,
        status: 'queued',
        request: {
          userId: state.userId,
          lang: state.lang,
          mode: mode as 'ask' | 'craft' | 'coach',
          query: input.query,
          text: input.text,
          scene: input.scene,
          exam: input.exam,
          articleId: input.articleId,
          helpLevel: input.helpLevel as 'L0' | 'L1' | 'L2' | 'L3' | undefined,
        },
      });
      saveSession(state);
      return [taskId];
    }

    // 多意图路由
    const matches = routeMulti(
      { query: input.query, text: input.text, mode },
      this.runtime.scenes,
    );

    if (matches.matches.length === 0) {
      // 无法路由时作为 clarify task（意图关键词仍会在 runAgent 里接住 plan/practice 等提问）
      const taskId = newTaskId();
      state.tasks.push({
        id: taskId,
        sceneId: '',
        status: 'queued',
        request: {
          userId: state.userId,
          lang: state.lang,
          mode: mode as 'ask' | 'craft' | 'coach',
          query: input.query,
          text: input.text,
        },
      });
      saveSession(state);
      return [taskId];
    }

    const taskIds: string[] = [];
    for (const match of matches.matches) {
      const taskId = newTaskId();
      state.tasks.push({
        id: taskId,
        sceneId: match.scene.id,
        status: 'queued',
        request: {
          userId: state.userId,
          lang: state.lang,
          mode: mode as 'ask' | 'craft' | 'coach',
          query: input.query,
          text: input.text,
          scene: match.scene.id,
          exam: input.exam,
        },
      });
      taskIds.push(taskId);
    }
    saveSession(state);
    return taskIds;
  }

  /** 按队列顺序执行所有 queued task */
  async *run(userId: string, sessionId: string): AsyncGenerator<SessionEvent> {
    // SSE 路由已发出响应头，这里沿用「yield 错误事件」而不是抛错，保证流式契约不破坏
    const state = this.resolveState(sessionId, userId);
    if (!state) {
      yield { type: 'error', message: '会话不存在或已过期' };
      return;
    }
    state.lastActiveAt = Date.now();

    for (const task of state.tasks) {
      if (task.status !== 'queued') continue;

      task.status = 'running';
      let currentBag: Bag = { ...state.sharedBag };

      try {
        for await (const event of runAgent(task.request, this.runtime, { initialBag: currentBag })) {
          const mapped = this.mapEvent(task.id, event);
          if (mapped) yield mapped;

          // 从 event 中提取 bag 更新
          if (event.type === 'done') {
            task.result = event.run;
            task.status = 'done';
            // 把 done 的 run 里的 contextDigest 合并进 sharedBag
            // 实际的 bag 数据无法从 event 中提取，但 profile.read 的结果已在 initialBag 里
          }
          if (event.type === 'error') {
            task.status = 'failed';
            task.error = event.message;
          }
          if (event.type === 'clarify') {
            // clarify 不算失败，但不继续执行
            task.status = 'done';
          }
        }
      } catch (err) {
        task.status = 'failed';
        task.error = (err as Error).message;
        yield { type: 'task-error', taskId: task.id, message: (err as Error).message };
      }

      // 合并 bag 到 sharedBag（profile.read 等共享数据）
      state.sharedBag = { ...state.sharedBag, ...currentBag };
      // 每个任务落一次库：进程在这里挂了，已完成的任务也不丢
      saveSession(state);
    }

    // 会话收尾事件：闭环统计的原始事实之一（R-006 埋点）
    recordEvent(userId, state.lang, 'session.completed', {
      sessionId,
      tasks: state.tasks.length,
      failed: state.tasks.filter((task) => task.status === 'failed').length,
    });
    saveSession(state);
    // 情景记忆：异步 LLM 摘要（R-007，设计文档 §5）—— 已同步提取事实，绝不阻塞这条响应；
    // 摘要落库后再触发蒸馏，否则蒸馏看不到刚写入的 episode（当日冷却照旧）。
    summarizeSession(state, this.runtime.deps)
      .catch(() => {
        /* 摘要内部已兜底，这里只为链路完整 */
      })
      .then(() => {
        distillIfNeeded(userId, state.lang, this.runtime.deps);
      });
    yield { type: 'session-done', sessionId };
  }

  getTask(userId: string, sessionId: string, taskId: string): SessionTask | undefined {
    const state = this.resolveState(sessionId, userId);
    if (!state) return undefined;
    return state.tasks.find((t) => t.id === taskId);
  }

  /** 无匹配或别人的会话一律返回 undefined（路由层据此 404），不泄露存在性 */
  getSession(userId: string, sessionId: string): SessionState | undefined {
    return this.resolveState(sessionId, userId) ?? undefined;
  }

  private mapEvent(taskId: string, event: AgentEvent): SessionEvent | null {
    switch (event.type) {
      case 'start':
        return { type: 'task-start', taskId, scene: event.scene, runId: event.runId };
      case 'step':
        return { type: 'task-step', taskId, step: event.step };
      case 'artifact':
        return { type: 'task-artifact', taskId, artifact: event.artifact };
      case 'verify':
        return { type: 'task-verify', taskId, report: event.report };
      case 'done':
        return { type: 'task-done', taskId, run: event.run };
      case 'clarify':
        return {
          type: 'task-clarify',
          taskId,
          message: event.message,
          candidates: event.candidates,
        };
      case 'error':
        return { type: 'task-error', taskId, message: event.message };
      default:
        return null;
    }
  }
}

export type { SessionEvent, SessionState, SessionTask };
