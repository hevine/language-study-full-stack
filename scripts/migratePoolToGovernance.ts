/**
 * 号池迁移：waiyu-baodian → lingua-ops（服务治理台）。
 *
 * 把 .data/app.db 里的 llm_keys（线路）与 llm_packs（资源包）导出成治理台的
 * data/pool/pool-state.json。Key 在脚本内存中完成「baodian 主密钥解密 →
 * 治理台主密钥重加密」，明文不落盘、不打印。
 *
 * 完整性自验：解密结果必须与库里的 key_fingerprint（sha256 前 10 位）和
 * key_masked（首 3 末 4）一致，否则中止——宁可不迁，不迁错。
 *
 * 幂等：重复执行会覆盖线路与资源包（baodian 库是源），保留治理台已有的
 * 项目注册与令牌；没有项目注册时自动注册 waiyu-baodian 并打印令牌一次。
 *
 * 用法：npx tsx scripts/migratePoolToGovernance.ts [--dry-run] [--gov <path>]
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const govIndex = args.indexOf('--gov');
const govFlag = govIndex >= 0 ? args[govIndex + 1] : undefined;
const GOV_HOME = path.resolve(govFlag || path.join('..', 'lingua-ops'));
const POOL_DIR = path.join(GOV_HOME, 'data', 'pool');
const STATE_PATH = path.join(POOL_DIR, 'pool-state.json');

if (!fs.existsSync(path.join(GOV_HOME, 'go.mod'))) {
  console.error(`✗ 治理台目录不对：${GOV_HOME}（可用 --gov <path> 指定）`);
  process.exit(1);
}

// ---- 密码学：与两侧实现同格式（v1:iv:tag:data，base64url 无填充） ----------

const KEY_BYTES = 32;

function normalizeKey(raw: string): Buffer {
  const text = raw.trim();
  if (/^[0-9a-fA-F]{64}$/.test(text)) return Buffer.from(text, 'hex');
  if (/^[A-Za-z0-9+/=]+$/.test(text)) {
    const decoded = Buffer.from(text, 'base64');
    if (decoded.length === KEY_BYTES) return decoded;
  }
  return crypto.createHash('sha256').update(text).digest();
}

function readBaodianMaster(): Buffer {
  if (process.env.LLM_MASTER_KEY?.trim()) return normalizeKey(process.env.LLM_MASTER_KEY);
  const file = path.join('.data', '.llmkey');
  if (fs.existsSync(file)) {
    const text = fs.readFileSync(file, 'utf8').trim();
    if (text) return normalizeKey(text);
  }
  throw new Error('找不到 baodian 主密钥（LLM_MASTER_KEY 或 .data/.llmkey），无法解密线路 Key');
}

function readOrCreateGovMaster(): { key: Buffer; generated: boolean; plaintext?: string } {
  const envPath = path.join(GOV_HOME, '.env');
  if (fs.existsSync(envPath)) {
    const match = fs.readFileSync(envPath, 'utf8').match(/^APP_POOL_MASTER_KEY=(.+)$/m);
    if (match && match[1].trim()) return { key: normalizeKey(match[1]), generated: false };
  }
  const file = path.join(POOL_DIR, '.masterkey');
  if (fs.existsSync(file)) {
    const text = fs.readFileSync(file, 'utf8').trim();
    if (text) return { key: normalizeKey(text), generated: false };
  }
  const generated = crypto.randomBytes(KEY_BYTES).toString('base64');
  return { key: normalizeKey(generated), generated: true, plaintext: generated };
}

function openSecret(master: Buffer, blob: string | null | undefined): string {
  const text = (blob ?? '').trim();
  if (!text) return '';
  if (!text.startsWith('v1:')) return text; // 旧明文平滑迁移语义
  const [, ivB64, tagB64, dataB64] = text.split(':');
  const decipher = crypto.createDecipheriv(
    'aes-256-gcm', master,
    Buffer.from(ivB64, 'base64url'),
  );
  decipher.setAuthTag(Buffer.from(tagB64, 'base64url'));
  return Buffer.concat([
    decipher.update(Buffer.from(dataB64, 'base64url')),
    decipher.final(),
  ]).toString('utf8');
}

function sealSecret(master: Buffer, plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', master, iv);
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ['v1', iv.toString('base64url'), tag.toString('base64url'), encrypted.toString('base64url')].join(':');
}

function fingerprint(secret: string): string {
  return crypto.createHash('sha256').update(secret.trim()).digest('hex').slice(0, 10);
}

// ---- 读 baodian 库 -----------------------------------------------------------

const db = new Database('.data/app.db', { readonly: true });

interface KeyRow {
  id: string;
  label: string;
  provider_id: string;
  base_url: string;
  model: string;
  key_cipher: string;
  key_masked: string;
  key_fingerprint: string;
  priority: number;
  enabled: number;
  status: string;
  cooldown_until: string | null;
  fail_count: number;
  success_count: number;
  last_error: string | null;
  last_error_at: string | null;
  last_used_at: string | null;
  created_at: string;
}

interface PackRow {
  id: string;
  label: string;
  provider_id: string | null;
  model: string;
  initial_tokens: number;
  snapshot_at: string;
  expires_at: string;
  note: string | null;
  enabled: number;
  created_at: string;
  updated_at: string;
}

const keyRows = db.prepare(
  'SELECT * FROM llm_keys ORDER BY priority ASC, created_at ASC',
).all() as KeyRow[];
const packRows = db.prepare(
  'SELECT * FROM llm_packs ORDER BY expires_at ASC, created_at ASC',
).all() as PackRow[];
db.close();

const JSON_MODE_BY_PROVIDER = new Set(['zhipu', 'dashscope', 'deepseek']);
const DEFAULT_TIMEOUT_MS = 90_000;

// ---- 迁移 -------------------------------------------------------------------

const baodianMaster = readBaodianMaster();
const gov = readOrCreateGovMaster();

const lines = keyRows.map((row) => {
  const plain = openSecret(baodianMaster, row.key_cipher);
  if (!plain) throw new Error(`线路 ${row.label}（${row.id}）解密为空，中止`);
  if (fingerprint(plain) !== row.key_fingerprint) {
    throw new Error(`线路 ${row.label} 指纹不匹配，主密钥可能已更换，中止`);
  }
  const masked = row.key_masked || '';
  if (masked && (masked.startsWith('v1:') || !plain.startsWith(masked.slice(0, 3)) || !plain.endsWith(masked.slice(-4)))) {
    throw new Error(`线路 ${row.label} 掩码与解密结果不一致，中止`);
  }
  return {
    id: row.id,
    label: row.label,
    providerId: row.provider_id,
    baseUrl: row.base_url,
    model: row.model,
    keyCipher: sealSecret(gov.key, plain), // 明文只存在于这一瞬间的内存里
    keyMasked: masked,
    keyFingerprint: row.key_fingerprint,
    jsonMode: JSON_MODE_BY_PROVIDER.has(row.provider_id),
    timeoutMs: DEFAULT_TIMEOUT_MS,
    priority: row.priority,
    enabled: Boolean(row.enabled),
    status: row.status === 'ready' ? 'ready' : row.status,
    cooldownUntil: row.cooldown_until,
    failCount: row.fail_count,
    successCount: row.success_count,
    lastError: row.last_error ?? '',
    lastErrorAt: row.last_error_at,
    lastUsedAt: row.last_used_at,
    createdAt: row.created_at,
    updatedAt: new Date().toISOString(),
  };
});

const packs = packRows.map((row) => ({
  id: row.id,
  label: row.label,
  // 通用包（model='*'）在 baodian 里没有平台维度，按「平台赠送」语义归 zhipu
  providerId: row.provider_id || 'zhipu',
  model: row.model,
  initialTokens: row.initial_tokens,
  snapshotAt: row.snapshot_at,
  expiresAt: row.expires_at,
  note: row.note ?? '',
  enabled: Boolean(row.enabled),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
}));

// ---- 项目注册（保留已有；没有则注册 waiyu-baodian） -------------------------

interface PoolProject {
  id: string;
  tokenCipher: string;
  createdAt: string;
}

interface PoolState {
  version: number;
  projects: PoolProject[];
  lines: unknown[];
  packs: unknown[];
}

let state: PoolState = { version: 1, projects: [], lines: [], packs: [] };
let issuedToken: string | null = null;
if (fs.existsSync(STATE_PATH)) {
  try {
    state = JSON.parse(fs.readFileSync(STATE_PATH, 'utf8')) as PoolState;
  } catch {
    console.error('✗ 治理台 pool-state.json 不是合法 JSON，中止（请人工确认后删除重建）');
    process.exit(1);
  }
}
state.projects ??= [];
state.lines = lines;
state.packs = packs;

if (!state.projects.some((p) => p.id === 'waiyu-baodian')) {
  const token = crypto.randomBytes(32).toString('hex');
  state.projects.push({ id: 'waiyu-baodian', tokenCipher: sealSecret(gov.key, token), createdAt: new Date().toISOString() });
  issuedToken = token;
}

// ---- 写入（原子替换） --------------------------------------------------------

if (dryRun) {
  console.log(`[dry-run] 将写入 ${STATE_PATH}`);
} else {
  fs.mkdirSync(POOL_DIR, { recursive: true });
  if (gov.generated) {
    fs.writeFileSync(path.join(POOL_DIR, '.masterkey'), `${gov.plaintext}\n`, { mode: 0o600 });
  }
  const tmp = path.join(POOL_DIR, `.tmp-migrate-${process.pid}`);
  fs.writeFileSync(tmp, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600 });
  fs.renameSync(tmp, STATE_PATH);
}

// ---- 汇报 -------------------------------------------------------------------

console.log(`✓ 线路 ${lines.length} 条 / 资源包 ${packs.length} 个 ${dryRun ? '（dry-run 未写入）' : `已写入 ${STATE_PATH}`}`);
for (const line of lines) {
  console.log(`  · [P${String(line.priority).padStart(3)}] ${line.label}  ${line.providerId}/${line.model}  ${line.keyMasked}${line.enabled ? '' : '（停用）'}`);
}
for (const pack of packs) {
  console.log(`  · ${pack.label}  ${pack.model}  ${pack.initialTokens.toLocaleString()} tokens  到期 ${pack.expiresAt.slice(0, 10)}`);
}
if (gov.generated) {
  const verb = dryRun ? '将生成' : '已生成';
  console.log(`✓ 治理台主密钥${verb}：${path.join(POOL_DIR, '.masterkey')}（也可改为在 ${path.join(GOV_HOME, '.env')} 配 APP_POOL_MASTER_KEY）`);
}
if (issuedToken && !dryRun) {
  console.log('');
  console.log('★ 已注册项目 waiyu-baodian，令牌（仅此一次展示，请立即存入 waiyu-baodian/.env）：');
  console.log(`  POOL_REMOTE_TOKEN=${issuedToken}`);
} else if (issuedToken && dryRun) {
  console.log('[dry-run] 将注册项目 waiyu-baodian（实际执行时打印令牌）');
} else {
  console.log('· 项目 waiyu-baodian 已注册过，令牌保持不变');
}
console.log('');
console.log('下一步：make build && make run 启动治理台，浏览器打开 /pool 核对数据；');
console.log('curl 探针见 docs/POOL-GOVERNANCE-DESIGN.md §4.1。');
