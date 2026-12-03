/**
 * 模型资源包：账户级的 token 赠款/资源包（如智谱新用户礼包、推理包、推荐包）。
 *
 * 与号池线路（Key + 模型）是两个维度：资源包是「钱」，线路是「路」。
 * 职责只有三个：
 *  1. 记录资源包：适用模型（或所有基础模型）、总额快照、到期时间；
 *  2. 估算余量：用 ai_gen_runs 里快照之后该模型的真实消耗，按「先到期先扣」
 *     在同模型的多个资源包之间分摊，得到每个包的预计剩余；
 *  3. 给调度提供排序依据：快到期且还有余量的包，其覆盖的线路排到候选列表前面
 *     （不用完就作废的额度先烧）。
 *
 * 余量是「预计」：平台控制台才是权威值；在别的系统里烧掉的 token 这里看不到，
 * 编辑资源包的总额会重置快照基点（把控制台最新余量填进来即可重新对齐）。
 */
import { randomUUID } from 'node:crypto';
import { db } from '../db';

const LOCAL_USER = 'local';

export interface LlmPackRecord {
  id: string;
  /** 包名，如「新用户礼包 500 万」 */
  label: string;
  /** 适用的模型名；'*' 表示所有按 token 计费的基础模型 */
  model: string;
  /** 快照时的总额（token） */
  initialTokens: number;
  expiresAt: string;
  /** 从这一刻起本系统的消耗才计入扣减 */
  snapshotAt: string;
  note: string | null;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LlmPackView extends LlmPackRecord {
  /** 估算已消耗（分摊到这个包的部分） */
  usedTokens: number;
  /** 预计剩余，钳到 0 */
  remainingTokens: number;
  daysLeft: number;
  expired: boolean;
  /** 调度紧迫：有余量且 14 天内到期，其覆盖的线路应优先参与轮换 */
  urgent: boolean;
}

interface PackRow {
  id: string;
  user_id: string;
  label: string;
  model: string;
  initial_tokens: number;
  expires_at: string;
  snapshot_at: string;
  note: string | null;
  enabled: number;
  created_at: string;
  updated_at: string;
}

function mapPack(row: PackRow): LlmPackRecord {
  return {
    id: row.id,
    label: row.label,
    model: row.model,
    initialTokens: row.initial_tokens,
    expiresAt: row.expires_at,
    snapshotAt: row.snapshot_at,
    note: row.note,
    enabled: Boolean(row.enabled),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function allRows(): PackRow[] {
  return db
    .prepare('SELECT * FROM llm_packs WHERE user_id = ? ORDER BY expires_at ASC, created_at ASC')
    .all(LOCAL_USER) as PackRow[];
}

interface UsageRun {
  model: string;
  totalTokens: number;
  createdAt: string;
}

/** 快照之后本系统的真实消耗（所有账号合计——号池是系统级配置） */
function usageSince(sinceIso: string): UsageRun[] {
  if (!sinceIso) return [];
  return db
    .prepare(
      `SELECT model, total_tokens AS totalTokens, created_at AS createdAt
       FROM ai_gen_runs WHERE created_at >= ? AND status = 'ok'`,
    )
    .all(sinceIso) as UsageRun[];
}

function covers(pack: LlmPackRecord, model: string): boolean {
  return pack.model === '*' || pack.model === model;
}

/**
 * 把每个模型的消耗按「先到期先扣」分摊到资源包上。
 * 一条消耗记录只进一个包：从覆盖它、且在消耗发生时仍有效（快照已生效、未过期）的包里，
 * 选到期最早的；那个包扣满后溢出到下一个。
 */
function allocateUsed(records: LlmPackRecord[]): Map<string, number> {
  const used = new Map<string, number>(records.map((pack) => [pack.id, 0]));
  if (records.length === 0) return used;

  const earliest = records.map((pack) => pack.snapshotAt).sort()[0];
  for (const run of usageSince(earliest)) {
    const candidates = records
      .filter(
        (pack) =>
          pack.enabled &&
          covers(pack, run.model) &&
          pack.snapshotAt <= run.createdAt &&
          pack.expiresAt > run.createdAt,
      )
      .sort((a, b) => a.expiresAt.localeCompare(b.expiresAt));
    let left = run.totalTokens;
    for (const pack of candidates) {
      if (left <= 0) break;
      const has = used.get(pack.id) ?? 0;
      const take = Math.min(left, Math.max(0, pack.initialTokens - has));
      if (take > 0) {
        used.set(pack.id, has + take);
        left -= take;
      }
    }
  }
  return used;
}

function packViews(): LlmPackView[] {
  const records = allRows().map(mapPack);
  const used = allocateUsed(records);
  const now = Date.now();
  return records.map((pack) => {
    const usedTokens = used.get(pack.id) ?? 0;
    const remainingTokens = Math.max(0, pack.initialTokens - usedTokens);
    const expired = Date.parse(pack.expiresAt) <= now;
    const daysLeft = Math.ceil((Date.parse(pack.expiresAt) - now) / 86_400_000);
    return {
      ...pack,
      usedTokens,
      remainingTokens,
      daysLeft,
      expired,
      urgent: pack.enabled && !expired && remainingTokens > 0 && daysLeft <= 14,
    };
  });
}

export function listPackViews(): LlmPackView[] {
  return packViews();
}

export interface PackInput {
  label: string;
  model: string;
  initialTokens: number;
  expiresAt: string;
  note?: string | null;
  enabled?: boolean;
}

function normalizeExpiry(expiresAt: string): string {
  const trimmed = expiresAt.trim();
  // 允许只填日期（2026-12-05），补成当天 23:59:59 的 ISO
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return new Date(`${trimmed}T23:59:59`).toISOString();
  }
  const parsed = Date.parse(trimmed);
  if (Number.isNaN(parsed)) throw new Error('到期时间格式不对，填 2026-12-05 这样的日期即可');
  return new Date(parsed).toISOString();
}

function validTokens(value: number): number {
  const tokens = Math.floor(value);
  if (!Number.isFinite(tokens) || tokens <= 0) throw new Error('总额要填正整数（单位 token）');
  return tokens;
}

export function addPack(input: PackInput): LlmPackView {
  const label = input.label.trim();
  const model = input.model.trim() || '*';
  const initialTokens = validTokens(input.initialTokens);
  if (!label) throw new Error('请填写资源包名称');
  const expiresAt = normalizeExpiry(input.expiresAt);
  if (Date.parse(expiresAt) <= Date.now()) throw new Error('这个资源包已经过期了，不用配置');

  const now = new Date().toISOString();
  const id = randomUUID();
  db.prepare(
    `INSERT INTO llm_packs
       (id, user_id, label, model, initial_tokens, expires_at, snapshot_at, note, enabled, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    LOCAL_USER,
    label.slice(0, 60),
    model.slice(0, 120),
    initialTokens,
    expiresAt,
    now,
    input.note?.trim().slice(0, 200) || null,
    input.enabled === false ? 0 : 1,
    now,
    now,
  );
  return packViews().find((pack) => pack.id === id)!;
}

export interface PackPatch {
  label?: string;
  model?: string;
  /** 改总额 = 重新对齐控制台余量：快照基点重置为现在 */
  initialTokens?: number;
  expiresAt?: string;
  note?: string | null;
  enabled?: boolean;
}

export function updatePack(id: string, patch: PackPatch): LlmPackView {
  const row = db.prepare('SELECT * FROM llm_packs WHERE id = ? AND user_id = ?').get(id, LOCAL_USER) as
    | PackRow
    | undefined;
  if (!row) throw new Error('这个资源包不存在');

  const initialTokens =
    patch.initialTokens !== undefined ? validTokens(patch.initialTokens) : row.initial_tokens;
  const resnapshot = initialTokens !== row.initial_tokens;
  const expiresAt = patch.expiresAt !== undefined ? normalizeExpiry(patch.expiresAt) : row.expires_at;

  db.prepare(
    `UPDATE llm_packs SET label = ?, model = ?, initial_tokens = ?, expires_at = ?, snapshot_at = ?,
       note = ?, enabled = ?, updated_at = ?
     WHERE id = ? AND user_id = ?`,
  ).run(
    patch.label !== undefined ? patch.label.trim().slice(0, 60) || row.label : row.label,
    patch.model !== undefined ? patch.model.trim().slice(0, 120) || '*' : row.model,
    initialTokens,
    expiresAt,
    resnapshot ? new Date().toISOString() : row.snapshot_at,
    patch.note !== undefined ? (patch.note?.trim().slice(0, 200) || null) : row.note,
    patch.enabled !== undefined ? (patch.enabled ? 1 : 0) : row.enabled,
    nowIso(),
    id,
    LOCAL_USER,
  );
  return packViews().find((pack) => pack.id === id)!;
}

export function deletePack(id: string): boolean {
  const result = db.prepare('DELETE FROM llm_packs WHERE id = ? AND user_id = ?').run(id, LOCAL_USER);
  return result.changes > 0;
}

function nowIso(): string {
  return new Date().toISOString();
}

/**
 * 调度排序键：这个模型当前「紧迫包」（有余量、未过期、14 天内到期）里最早的到期时间。
 * 没有紧迫包返回 +Infinity。keyPool.poolCandidates 用它做稳定排序——
 * 先烧快作废的额度，其余线路保持用户排好的优先级。
 */
export function urgentExpiryMs(model: string): number {
  const now = Date.now();
  let earliest = Number.POSITIVE_INFINITY;
  for (const view of packViews()) {
    if (!view.urgent) continue;
    if (!covers(view, model)) continue;
    earliest = Math.min(earliest, Date.parse(view.expiresAt));
  }
  return earliest;
}

/**
 * 停用判定：某模型的「显式」资源包（精确写了模型名的，非 '*'）全部过期/耗尽/停用时，
 * 该模型的号池线路应停止调度——包没了还继续调用，就会掉进平台钱包按量计费。
 * 预估余量为 0 也算停：估完继续打就是纯花钱，等用户「校正余量」后自动复活。
 * 通用包（'*'）表达不了平台归属，不参与停用判定，只做余量展示与紧迫度排序。
 */
export function isModelPackStopped(model: string): boolean {
  if (!model || model === '*') return false;
  const explicit = packViews().filter((pack) => pack.model === model);
  if (explicit.length === 0) return false;
  return !explicit.some((pack) => pack.enabled && !pack.expired && pack.remainingTokens > 0);
}
