/**
 * 双跑对账：本地 ai_gen_runs 按天 vs 治理台 usage 台账按天（project=waiyu-baodian）。
 *
 *   LINGUA_OPS_TOKEN=<治理台 APP_API_TOKEN> npm run reconcile:pool
 *   LINGUA_OPS_TOKEN=... npm run reconcile:pool -- --days 7
 *
 * 治理台 URL 取 LINGUA_OPS_URL，缺省回落 POOL_REMOTE_URL，再缺省 http://127.0.0.1:8787。
 * /api/pool/stats 是面板级接口：治理台配置了 APP_API_TOKEN 时必填；
 * 未配置（面板开放）时省略即可，请求 403 时按提示补上。
 *
 * 已知口径差异——出现小额差额不一定是丢上报，先看这里再下结论：
 *   · 治理台账本记「每一次上游调用」；ai_gen_runs 只覆盖 AI 题库生成这一类，
 *     批改 / 讲解 / 聊天等其它 chat() 调用只进治理台账本；
 *   · 治理台失联回落本地号池期间，本地线路的消耗不会上报（治理台不认识本地 keyId）；
 *   · 上报是 fire-and-forget，进程恰好退出的瞬间可能丢个别记录。
 * 所以正常形态是「治理台 ≥ 本地题库」；本地反超或差距突然放大才需要排查。
 */
import fs from 'node:fs';
import path from 'node:path';

// ---- 参数 -------------------------------------------------------------------

const argDays = process.argv.findIndex((item) => item === '--days');
const days = argDays > -1 ? Number.parseInt(process.argv[argDays + 1] ?? '', 10) || 14 : 14;
const url = (process.env.LINGUA_OPS_URL ?? process.env.POOL_REMOTE_URL ?? 'http://127.0.0.1:8787').replace(/\/+$/, '');
const token = process.env.LINGUA_OPS_TOKEN ?? '';
const project = process.env.POOL_REMOTE_PROJECT ?? 'waiyu-baodian';

const dbPath = path.resolve('./.data/app.db');
if (!fs.existsSync(dbPath)) {
  console.error(`本地数据库不存在：${dbPath}`);
  process.exit(1);
}

const pad = (value: number) => String(value).padStart(2, '0');
/** created_at 存 UTC ISO；治理台按服务器本地时区（本机 Asia/Shanghai）切天，两边要对齐 */
const localDay = (iso: string): string => {
  const date = new Date(iso);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// ---- 本地：ai_gen_runs 按天合计 ----------------------------------------------

const { db, closeDb } = await import('../server/src/db/index.ts');

const since = new Date();
since.setHours(0, 0, 0, 0);
since.setDate(since.getDate() - (days - 1));
const sinceIso = since.toISOString();

const rows = db
  .prepare(
    `SELECT created_at, prompt_tokens, completion_tokens, total_tokens
     FROM ai_gen_runs WHERE created_at >= ? ORDER BY created_at ASC`,
  )
  .all(sinceIso) as Array<{ created_at: string; prompt_tokens: number; completion_tokens: number; total_tokens: number }>;

const localByDay = new Map<string, { tokens: number; runs: number }>();
for (const row of rows) {
  const day = localDay(row.created_at);
  const entry = localByDay.get(day) ?? { tokens: 0, runs: 0 };
  entry.tokens += row.total_tokens || row.prompt_tokens + row.completion_tokens;
  entry.runs += 1;
  localByDay.set(day, entry);
}

// ---- 远端：治理台 stats 按天 byProject ---------------------------------------

const response = await fetch(`${url}/api/pool/stats?days=${days + 1}`, {
  headers: token ? { authorization: `Bearer ${token}` } : {},
  signal: AbortSignal.timeout(5000),
});
if (response.status === 403) {
  console.error(`治理台要求面板令牌：请设置 LINGUA_OPS_TOKEN 后重试（${url}）`);
  closeDb();
  process.exit(1);
}
if (!response.ok) {
  console.error(`治理台 stats 请求失败：HTTP ${response.status}（${url}）`);
  closeDb();
  process.exit(1);
}
const body = (await response.json()) as {
  data?: { days?: Array<{ date: string; byProject?: Record<string, number> }> };
};
const remoteByDay = new Map<string, number>();
for (const day of body.data?.days ?? []) {
  remoteByDay.set(day.date, day.byProject?.[project] ?? 0);
}

closeDb();

// ---- 输出 -------------------------------------------------------------------

const allDays = [...new Set([...localByDay.keys(), ...remoteByDay.keys()])].sort();
const fmt = (value: number) => value.toLocaleString('en-US');

console.log(`对账区间：最近 ${days} 天（含今天）· 项目 ${project}`);
console.log('');
console.log('日期          本地题库(ai_gen_runs)   治理台(全部调用)   差额(治理台−本地)   本地runs');
let sumLocal = 0;
let sumRemote = 0;
for (const day of allDays) {
  const localEntry = localByDay.get(day) ?? { tokens: 0, runs: 0 };
  const remoteTokens = remoteByDay.get(day) ?? 0;
  sumLocal += localEntry.tokens;
  sumRemote += remoteTokens;
  const delta = remoteTokens - localEntry.tokens;
  console.log(
    `${day}    ${fmt(localEntry.tokens).padStart(12)}   ${fmt(remoteTokens).padStart(12)}   ${fmt(delta).padStart(12)}   ${String(localEntry.runs).padStart(6)}`,
  );
}
console.log('-'.repeat(78));
console.log(
  `合计          ${fmt(sumLocal).padStart(12)}   ${fmt(sumRemote).padStart(12)}   ${fmt(sumRemote - sumLocal).padStart(12)}`,
);
console.log('');
console.log('口径提醒：治理台账本含题库之外的全部 chat() 调用（批改/讲解/聊天），');
console.log('且失联回落本地池期间的消耗不上报——正常形态是「治理台 ≥ 本地题库」。');
console.log('本地反超、或差额突然放大时，查治理台 usage-*.jsonl 与本进程日志里的「上报失败」。');
