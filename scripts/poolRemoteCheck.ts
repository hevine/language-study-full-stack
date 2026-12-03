/**
 * 远端模型池接入自检：本地起一个「假治理台 + 假上游」，验证 POOL_REMOTE_ENABLED=true
 * 时 llm.ts 的远端优先路径与失联回落。全程不碰真实平台、不消耗额度。
 *
 *   npm run check:pool-remote
 *
 * 覆盖：
 *   1. dispatch 候选按治理台顺序返回（source=remote）
 *   2. 生成走远端线路：坏线失败自动换好线，本地号池不被误记账
 *   3. 用量/失败上报到达治理台；失败分类（kind/cooldownMs）由本地 classifyLlmFailure 直传
 *   4. dispatch 缓存：TTL 内不再请求治理台，过期后重新拉取
 *   5. 治理台失联 → 回落本地号池，本地记账（markPoolSuccess）恢复
 *
 * 「关」态回归由 npm run check:pool 覆盖（它不设 POOL_REMOTE_*，走纯本地路径）。
 * 假治理台下发的 ttlMs=500ms：失联演练不用真等 30 秒缓存过期。
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const dataDir = path.resolve('.data/pool-remote-check');
fs.rmSync(dataDir, { recursive: true, force: true });
fs.mkdirSync(dataDir, { recursive: true });
process.env.DATA_DIR = dataDir;
process.env.LLM_API_KEY = '';
process.env.LLM_BASE_URL = '';
process.env.LLM_MODEL = '';
process.env.POOL_REMOTE_ENABLED = 'true';
process.env.POOL_REMOTE_PROJECT = 'pool-remote-check';
process.env.POOL_REMOTE_TOKEN = 'test-token';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** 假治理台收到的请求记录 */
interface UsageReport {
  keyId: string;
  providerId: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  latencyMs: number;
  ok: boolean;
}
interface FailureReport {
  keyId: string;
  model: string;
  status: number;
  message: string;
  kind: string;
  cooldownMs: number;
}

const upstreamHits = { broken: 0, working: 0, local: 0 };
const usageReports: UsageReport[] = [];
const failureReports: FailureReport[] = [];
let dispatchHits = 0;
let dispatchRejected = false;

const UPSTREAM_OK_BODY = JSON.stringify({
  choices: [{ message: { content: '{"ok":true}' }, finish_reason: 'stop' }],
  usage: { prompt_tokens: 100, completion_tokens: 50, total_tokens: 150 },
});

/** 假上游：/broken 恒 500，/working 与 /local 正常带 usage */
const upstream = http.createServer((req, res) => {
  const url = req.url ?? '';
  const name = url.startsWith('/broken/')
    ? 'broken'
    : url.startsWith('/working/')
      ? 'working'
      : url.startsWith('/local/')
        ? 'local'
        : null;
  if (!name) {
    res.writeHead(404).end('not found');
    return;
  }
  upstreamHits[name] += 1;
  if (name === 'broken') {
    res.writeHead(500, { 'content-type': 'application/json' }).end('{"error":{"message":"internal error"}}');
    return;
  }
  res.writeHead(200, { 'content-type': 'application/json' }).end(UPSTREAM_OK_BODY);
});

function readBody(req: http.IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

await new Promise<void>((resolve) => upstream.listen(0, '127.0.0.1', resolve));
const upstreamPort = (upstream.address() as { port: number }).port;
const upstreamBase = (name: string) => `http://127.0.0.1:${upstreamPort}/${name}/v1`;

/** 假治理台：鉴权/项目校验对齐 lingua-ops，响应形状与 /api/pool/* 一致 */
const governance = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  const auth = req.headers.authorization ?? '';
  if (auth !== 'Bearer test-token') {
    res.writeHead(403, { 'content-type': 'application/json' }).end('{"error":{"code":"pool_unauthorized"}}');
    return;
  }
  if (url.searchParams.get('project') !== 'pool-remote-check') {
    res.writeHead(403, { 'content-type': 'application/json' }).end('{"error":{"code":"pool_project_mismatch"}}');
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/pool/dispatch') {
    dispatchHits += 1;
    if (dispatchRejected) {
      res.writeHead(503).end('down');
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' }).end(
      JSON.stringify({
        data: {
          lines: [
            {
              keyId: 'remote-broken',
              label: '远端坏线',
              providerId: 'custom',
              baseUrl: upstreamBase('broken'),
              apiKey: 'sk-remote-broken-key',
              model: 'remote-model',
              jsonMode: false,
              timeoutMs: 8000,
            },
            {
              keyId: 'remote-working',
              label: '远端好线',
              providerId: 'custom',
              baseUrl: upstreamBase('working'),
              apiKey: 'sk-remote-working-key',
              model: 'remote-model',
              jsonMode: false,
              timeoutMs: 8000,
            },
          ],
          stoppedModels: [],
          leaseId: 'lease-check',
          ttlMs: 500,
        },
      }),
    );
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/pool/usage') {
    void readBody(req).then((body) => {
      usageReports.push(JSON.parse(body) as UsageReport);
      res.writeHead(200, { 'content-type': 'application/json' }).end('{"data":{"accepted":true}}');
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/pool/failure') {
    void readBody(req).then((body) => {
      failureReports.push(JSON.parse(body) as FailureReport);
      res.writeHead(200, { 'content-type': 'application/json' }).end('{"data":{"applied":true}}');
    });
    return;
  }

  res.writeHead(404).end('not found');
});

await new Promise<void>((resolve) => governance.listen(0, '127.0.0.1', resolve));
const governancePort = (governance.address() as { port: number }).port;
process.env.POOL_REMOTE_URL = `http://127.0.0.1:${governancePort}`;

const { runMigrations, db, closeDb } = await import('../server/src/db/index.ts');
const { addPoolKey, deletePoolKey } = await import('../server/src/services/keyPool.ts');
const { chat, resolveLlmConfig } = await import('../server/src/services/llm.ts');
const { remoteCandidates } = await import('../server/src/services/poolRemote.ts');

const checks: Array<{ name: string; run: () => Promise<string> }> = [];
const failures: string[] = [];
function check(name: string, run: () => Promise<string>) {
  checks.push({ name, run });
}

runMigrations();

const local = addPoolKey({
  label: '本地兜底线',
  baseUrl: upstreamBase('local'),
  model: 'local-model',
  apiKey: 'sk-remote-check-local-0001',
  providerId: 'custom',
});

check('远端候选按治理台顺序返回（source=remote）', async () => {
  const candidates = await remoteCandidates('balanced');
  if (!candidates) throw new Error('远端候选为 null（dispatch 失败？）');
  if (candidates.length !== 2) throw new Error(`应返回 2 条线路，实际 ${candidates.length}`);
  if (candidates[0].keyId !== 'remote-broken') throw new Error(`顺序不对：第一条是 ${candidates[0].keyId}`);
  if (candidates.some((item) => item.source !== 'remote')) throw new Error('source 应为 remote');
  if (candidates[0].apiKey !== 'sk-remote-broken-key') throw new Error('Key 明文没有透传');
  if (dispatchHits !== 1) throw new Error(`dispatch 应恰好 1 次，实际 ${dispatchHits}`);
  return `2 条线路 · 顺序 治理台优先 · dispatch ${dispatchHits} 次`;
});

check('生成走远端线路：坏线失败自动换好线，本地号池不被误记账', async () => {
  const { config } = resolveLlmConfig();
  if (!config) throw new Error('没有解析出配置');
  const text = await chat(config, [{ role: 'user', content: 'ping' }], { retries: 0 });
  if (!text.includes('"ok"')) throw new Error(`返回内容异常：${text}`);
  if (upstreamHits.broken !== 1) throw new Error(`坏线应被尝试 1 次，实际 ${upstreamHits.broken}`);
  if (upstreamHits.working !== 1) throw new Error(`好线应被命中 1 次，实际 ${upstreamHits.working}`);
  if (upstreamHits.local !== 0) throw new Error('远端可用时不应动本地线路');
  const row = db.prepare('SELECT success_count, fail_count FROM llm_keys WHERE id = ?').get(local.id) as {
    success_count: number;
    fail_count: number;
  };
  if (row.success_count !== 0 || row.fail_count !== 0) throw new Error('远端线路的成败被记进了本地库');
  return `broken×1 → working×1 · 本地库未动 · 上行用了 ${upstreamHits.working} 次好线`;
});

check('用量与失败上报到达治理台，失败分类由本地直传', async () => {
  await sleep(300); // 上报是 fire-and-forget，给它一点落地时间
  if (usageReports.length !== 2) throw new Error(`用量上报应 2 笔（失败+成功），实际 ${usageReports.length}`);
  const brokenUsage = usageReports.find((item) => item.keyId === 'remote-broken');
  const workingUsage = usageReports.find((item) => item.keyId === 'remote-working');
  if (!brokenUsage || brokenUsage.ok !== false) throw new Error('坏线的 ok=false 用量没有上报');
  if (!workingUsage || workingUsage.ok !== true) throw new Error('好线的 ok=true 用量没有上报');
  if (workingUsage.promptTokens !== 100 || workingUsage.completionTokens !== 50) {
    throw new Error(`成功用量数字不对：${workingUsage.promptTokens}/${workingUsage.completionTokens}`);
  }
  if (usageReports.every((item) => item.providerId !== 'custom' || item.model !== 'remote-model')) {
    throw new Error('providerId/model 没带上');
  }
  if (failureReports.length !== 1) throw new Error(`失败上报应 1 笔，实际 ${failureReports.length}`);
  const failure = failureReports[0];
  if (failure.keyId !== 'remote-broken') throw new Error('失败上报的线路不对');
  if (failure.kind !== 'transient' || failure.cooldownMs !== 60_000) {
    throw new Error(`500 应分类为 transient/60s，实际 ${failure.kind}/${failure.cooldownMs}`);
  }
  if (failure.status !== 500) throw new Error('上游 HTTP 状态没有透传');
  return `usage×2（1 败 1 成 100+50 tok）· failure kind=transient cooldown=60s status=500`;
});

check('dispatch 缓存生效：TTL 内再次生成不再请求治理台', async () => {
  const { config } = resolveLlmConfig();
  const text = await chat(config!, [{ role: 'user', content: 'ping again' }], { retries: 0 });
  if (!text.includes('"ok"')) throw new Error(`返回内容异常：${text}`);
  // 上次成功的好线应被优先命中，不再重试坏线
  if (upstreamHits.broken !== 1) throw new Error('上次成功的线路没有被优先');
  if (upstreamHits.working !== 2) throw new Error(`好线应累计 2 次，实际 ${upstreamHits.working}`);
  if (dispatchHits !== 1) throw new Error(`TTL 内不应重新 dispatch，实际 ${dispatchHits}`);
  return `第二次生成直用好线 · dispatch 仍为 ${dispatchHits} 次（缓存命中）`;
});

check('缓存过期后重新拉取 dispatch', async () => {
  await sleep(700); // 假治理台 ttlMs=500，缓存应已过期
  const { config } = resolveLlmConfig();
  const text = await chat(config!, [{ role: 'user', content: 'third' }], { retries: 0 });
  if (!text.includes('"ok"')) throw new Error(`返回内容异常：${text}`);
  if (dispatchHits !== 2) throw new Error(`缓存过期后应重新 dispatch，实际 ${dispatchHits}`);
  if (upstreamHits.working !== 3) throw new Error(`好线应累计 3 次，实际 ${upstreamHits.working}`);
  return `dispatch 第 2 次（缓存刷新）· 仍走远端`;
});

check('治理台失联 → 回落本地号池，本地记账恢复', async () => {
  governance.closeAllConnections();
  await new Promise<void>((resolve) => governance.close(() => resolve()));
  await sleep(700); // 等缓存过期，下一次生成才会真正撞到失联
  const { config } = resolveLlmConfig();
  const text = await chat(config!, [{ role: 'user', content: 'fallback' }], { retries: 0 });
  if (!text.includes('"ok"')) throw new Error(`回落本地池后生成失败：${text}`);
  if (dispatchHits !== 2) throw new Error('失联后不应有成功的 dispatch');
  if (upstreamHits.local !== 1) throw new Error(`应回落到本地线路，实际本地被调 ${upstreamHits.local} 次`);
  if (upstreamHits.working !== 3) throw new Error('失联后不应再打远端线路');
  const row = db.prepare('SELECT success_count FROM llm_keys WHERE id = ?').get(local.id) as {
    success_count: number;
  };
  if (row.success_count !== 1) throw new Error('本地线路的成功没有被记账（markPoolSuccess 没生效）');
  return '生成不中断 · 本地兜底线 ×1 · 本地记账恢复';
});

for (const item of checks) {
  try {
    const detail = await item.run();
    console.log(`✅ ${item.name}：${detail}`);
  } catch (err) {
    failures.push(item.name);
    console.log(`❌ ${item.name}：${(err as Error).message}`);
  }
}

try {
  deletePoolKey(local.id);
} catch {
  /* ignore */
}
closeDb();
upstream.close();
upstream.closeAllConnections();
fs.rmSync(dataDir, { recursive: true, force: true });

console.log('');
if (failures.length > 0) {
  console.error(`远端池自检失败 ${failures.length}/${checks.length} 项：${failures.join('、')}`);
  process.exit(1);
}
console.log(`远端池自检通过 ${checks.length}/${checks.length} 项`);
