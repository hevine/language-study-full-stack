/**
 * 远端模型池客户端（lingua-ops 服务治理台，协同模式）。
 *
 * 分工见 docs/POOL-GOVERNANCE-DESIGN.md §2/§3：调用热路径不经过治理台，
 * 这里只做两件事——
 * 1. 按 profile 向治理台要一次「有序候选线路」，缓存期内零网络请求直接复用；
 * 2. 把每次真实调用的用量与失败尽力上报（fire-and-forget）：
 *    治理台据此记用量账本，ok=true 顺带清线路冷却，失败按同一套冷却规则挂冷却。
 *    失败分类以本进程 classifyLlmFailure 的结果为准（kind/cooldownMs 原样直传，单一事实源）。
 *
 * 失联语义：任何网络问题都不抛错——dispatch 失败返回 null，让 llm.ts 回落本地
 * keyPool，生成永不因为治理台而中断。缓存新鲜度压到 30s（治理台给 60s），
 * 保证失联演练里最多 30s 就切回本地池；此后每 30s 探测一次治理台是否恢复。
 */
import { env } from '../config/env';
import { logger } from '../lib/logger';
import type { FailureInfo, PoolCandidate } from './keyPool';
import type { RunProfile } from './lineCaps';

/** 缓存新鲜度上限：治理台 ttlMs=60s，这里压到 30s，失联后最多 30s 回落本地池 */
const CACHE_TTL_CAP_MS = 30_000;
/** dispatch 失败后的熔断窗口：期间不再撞失联的治理台，直接走本地池 */
const DOWN_BACKOFF_MS = 30_000;
/** dispatch / 上报的单次超时。回环接口 3s 足够；上报尽力而为，超时即丢 */
const FETCH_TIMEOUT_MS = 3_000;

/** 治理台 dispatch 响应里的单条线路（Key 为明文，仅存在于回环响应与本进程内存） */
interface RemoteLine {
  keyId: string;
  label: string;
  providerId: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  jsonMode: boolean;
  timeoutMs: number;
  lastError?: string;
}

interface DispatchData {
  lines?: RemoteLine[];
  stoppedModels?: string[];
  leaseId?: string;
  ttlMs?: number;
}

interface CacheEntry {
  candidates: PoolCandidate[];
  expiresAt: number;
}

/** 按 profile 分桶的 dispatch 缓存 */
const cache = new Map<RunProfile, CacheEntry>();

/** 治理台失联的熔断截止时间（epoch ms）；0 表示正常 */
let downUntil = 0;

export function remoteEnabled(): boolean {
  return env.poolRemote.enabled;
}

function toCandidate(line: RemoteLine): PoolCandidate {
  return {
    keyId: line.keyId,
    label: line.label,
    providerId: line.providerId,
    baseUrl: line.baseUrl,
    apiKey: line.apiKey,
    model: line.model,
    jsonMode: line.jsonMode,
    timeoutMs: line.timeoutMs > 0 ? line.timeoutMs : env.llm.timeoutMs,
    lastError: line.lastError ?? null,
    source: 'remote',
  };
}

/**
 * 当前 profile 的候选线路。缓存期内直接复用；过期后向治理台刷新，
 * 刷新失败即熔断一段时间并返回 null（调用方回落本地池）。
 */
export async function remoteCandidates(profile: RunProfile): Promise<PoolCandidate[] | null> {
  if (!remoteEnabled()) return null;

  const hit = cache.get(profile);
  if (hit && hit.expiresAt > Date.now()) return hit.candidates;
  if (Date.now() < downUntil) return null;

  try {
    const query = `project=${encodeURIComponent(env.poolRemote.project)}&profile=${encodeURIComponent(profile)}`;
    const response = await fetch(`${env.poolRemote.url}/api/pool/dispatch?${query}`, {
      headers: { authorization: `Bearer ${env.poolRemote.token}` },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`dispatch 返回 ${response.status}`);
    const body = (await response.json()) as { data?: DispatchData };
    const lines = body.data?.lines ?? [];
    if (lines.length === 0) throw new Error('dispatch 返回空线路列表');
    const candidates = lines.map(toCandidate);
    const ttl = Math.min(
      body.data?.ttlMs && body.data.ttlMs > 0 ? body.data.ttlMs : CACHE_TTL_CAP_MS,
      CACHE_TTL_CAP_MS,
    );
    cache.set(profile, { candidates, expiresAt: Date.now() + ttl });
    if (downUntil > 0) logger.info('远端模型池恢复，重新接管线路调度');
    downUntil = 0;
    return candidates;
  } catch (err) {
    downUntil = Date.now() + DOWN_BACKOFF_MS;
    logger.warn('远端模型池不可用，回落本地号池', {
      message: (err as Error).message,
      retryInSec: Math.round(DOWN_BACKOFF_MS / 1000),
    });
    return null;
  }
}

export interface RemoteUsageInput {
  keyId: string | null;
  providerId: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  latencyMs: number;
  /** 真实上游请求的成败；ok=false 的记录治理台只记账不清冷却 */
  ok: boolean;
}

/** 用量上报（尽力而为）。ok=true 时治理台顺带 markSuccess 清该线路冷却 */
export function reportUsage(input: RemoteUsageInput): void {
  if (!remoteEnabled()) return;
  void post('/api/pool/usage', {
    keyId: input.keyId ?? '',
    providerId: input.providerId,
    model: input.model,
    promptTokens: Math.max(0, Math.round(input.promptTokens)),
    completionTokens: Math.max(0, Math.round(input.completionTokens)),
    latencyMs: Math.max(0, Math.round(input.latencyMs)),
    ok: input.ok,
  });
}

export interface RemoteFailureInput {
  keyId: string | null;
  model: string;
  /** classifyLlmFailure 的结果：kind+cooldownMs 齐全时治理台直接采用，不二次分类 */
  info: FailureInfo;
  /** 上游 HTTP 状态；连接失败/超时为 undefined，按 0 传给治理台 */
  status?: number;
}

/** 失败上报（尽力而为）。治理台按同一套冷却规则标记线路，面板与事件流可见 */
export function reportFailure(input: RemoteFailureInput): void {
  if (!remoteEnabled()) return;
  void post('/api/pool/failure', {
    keyId: input.keyId ?? '',
    model: input.model,
    status: input.status ?? 0,
    message: input.info.message,
    kind: input.info.kind,
    cooldownMs: input.info.cooldownMs,
  });
}

async function post(path: string, body: Record<string, unknown>): Promise<void> {
  try {
    const query = `project=${encodeURIComponent(env.poolRemote.project)}`;
    const response = await fetch(`${env.poolRemote.url}${path}?${query}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${env.poolRemote.token}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`返回 ${response.status}`);
  } catch (err) {
    logger.warn('模型池上报失败（不影响调用，治理台账本可能少一笔）', {
      path,
      message: (err as Error).message,
    });
  }
}
