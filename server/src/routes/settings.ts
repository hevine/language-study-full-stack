import { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import {
  LLM_PROVIDERS,
  providerById,
  providerForBaseUrl,
  type LlmProvider,
} from '../content/llmProviders';
import { env } from '../config/env';
import { currentUserId } from '../auth/requestScope';
import { asyncHandler, parseBody } from '../lib/http';
import { upstreamBaseUrl } from '../lib/upstreamUrl';
import { requireRole } from '../middleware/auth';
import { ConfigError, NotFoundError, UpstreamError } from '../lib/errors';
import { masterKeyPath, masterKeySource, redactSecret, tightenPermissions } from '../lib/secret';
import { ensureProfile, getSetting, setSetting, updateProfile } from '../repositories/misc';
import {
  addPoolKey,
  candidateById,
  deletePoolKey,
  hasEnvKey,
  listPoolKeys,
  poolSummary,
  reorderPoolKeys,
  resetPoolKey,
  updatePoolKey,
} from '../services/keyPool';
import {
  lineDispatchPreview,
  llmStatus,
  pingLlm,
  resolveLlmConfig,
  type LlmConfig,
} from '../services/llm';
import { pingAsr, readAsrSettings, saveAsrSettings } from '../services/asr';
import { localAsrStatus, startLocalAsr } from '../services/localAsr';
import {
  addAsrPoolKey,
  asrCandidateById,
  deleteAsrPoolKey,
  reorderAsrPoolKeys,
  resetAsrPoolKey,
  updateAsrPoolKey,
} from '../services/asrPool';
import { addPack, deletePack, listPackViews, updatePack } from '../services/llmPacks';

export const settingsRouter = Router();

/**
 * 写操作角色门禁 —— 整体评审 H-1 的修复（决策记录见 DECISIONS.md D-003）。
 *
 * Key 池与线路配置是系统级共享资源（见 services/keyPool.ts 头注释）：
 *   · AUTH_REQUIRED=true（多用户）：POST/PUT/PATCH/DELETE 一律要求 admin，
 *     放在 router 级而不是逐个路由挂，是为了让「将来新增的写端点」默认被拦（fail-closed）；
 *   · AUTH_REQUIRED=false（单机游客，默认）：保持本机直用习惯，不做角色拦截。
 * 读接口（GET）与用户自身资料（PUT /profile）不受影响；多用户形态下的「必须登录」
 * 由 routes/index.ts 在业务路由前挂的 enforceAuth 统一兜底。
 */
const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const settingsWriteGuard: RequestHandler = (req, res, next) => {
  // 业务路由都是自前缀式（'/settings/...'）挂到 /api 根：router 级 use 会看到
  // 其他路由（/agent、/plans...）的请求，必须先按路径收窄，否则会越权拦人
  //（2026-12-02 M-2 验证时发现该回归：学生 POST /agent/* 被误 403）。
  if (!req.path.startsWith('/settings')) return next();
  if (!env.auth.required || !WRITE_METHODS.has(req.method) || req.path === '/profile') {
    return next();
  }
  requireRole('admin')(req, res, next);
};
settingsRouter.use(settingsWriteGuard);

/** 前端下拉用的服务商预设（含免费额度说明与申请入口） */
function providerPayload(provider: LlmProvider) {
  return {
    id: provider.id,
    name: provider.name,
    vendor: provider.vendor,
    baseUrl: provider.baseUrl,
    defaultModel: provider.defaultModel,
    models: provider.models,
    freeNote: provider.freeNote,
    applyUrl: provider.applyUrl,
    applyLabel: provider.applyLabel,
    keyHint: provider.keyHint,
    jsonMode: provider.jsonMode,
  };
}

function readLlmSettings() {
  const status = llmStatus();
  const keys = listPoolKeys();
  const first = keys.find((key) => key.enabled && key.status === 'ready') ?? keys[0];

  return {
    configured: status.configured,
    availableNow: status.pool.ready,
    summary: status.pool,
    baseUrl: first?.baseUrl ?? status.baseUrl,
    model: first?.model ?? status.model,
    source: status.source,
    providerId: first?.providerId ?? status.providerId,
    providerName: first?.providerName ?? status.providerName,
    jsonMode: first?.jsonMode ?? status.jsonMode,
    // 每种请求画像下各线路会怎样参与：给「线路不删但按需调度」一个可见的交代
    dispatch: lineDispatchPreview(),
    // 只给掩码，永远不回传明文
    apiKeyMasked: first?.maskedKey ?? '',
    storage: {
      encrypted: true,
      algorithm: 'AES-256-GCM',
      masterKeySource: masterKeySource(),
      masterKeyPath: masterKeyPath().replace(env.dataDir, '.data'),
      dataDir: env.dataDir.replace(env.rootDir, '.'),
      dbFile: env.dbPath.replace(env.rootDir, '.'),
      envKeyActive: hasEnvKey(),
    },
    providers: LLM_PROVIDERS.filter((provider) => provider.id !== 'custom').map(providerPayload),
    keys,
    // 资源包：余量是按本系统真实消耗估算的「预计值」，控制台才是权威
    packs: listPackViews(),
  };
}

settingsRouter.get(
  '/settings',
  asyncHandler(async (_req, res) => {
    const profile = ensureProfile();
    res.json({ profile, llm: readLlmSettings(), asr: readAsrSettings() });
  }),
);

/** 语音识别（录音转写）线路：Key 加密保存，响应只回掩码 */
settingsRouter.put(
  '/settings/asr',
  asyncHandler(async (req, res) => {
    const body = parseBody(
      z.object({ baseUrl: upstreamBaseUrl, model: z.string().max(120), apiKey: z.string().max(400).optional() }),
      req.body,
    );
    const asr = saveAsrSettings({ baseUrl: body.baseUrl, model: body.model, apiKey: body.apiKey });
    res.json({ asr });
  }),
);

/* ------------------------- 语音识别号池 ------------------------- */

/** 本地兜底服务的实时状态：是否在跑、模型是否驻留、上次识别耗时 */
settingsRouter.get(
  '/settings/asr/local',
  asyncHandler(async (_req, res) => {
    res.json(await localAsrStatus());
  }),
);

/** 设置页的「启动服务」：按需拉起本地进程（冷启动要等模型读进内存，接口本身很快） */
settingsRouter.post(
  '/settings/asr/local/start',
  asyncHandler(async (_req, res) => {
    res.json(await startLocalAsr());
  }),
);

const AsrKeyInput = z.object({
  label: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl,
  model: z.string().max(120),
  apiKey: z.string().max(400),
  persist: z.boolean().optional(),
  enabled: z.boolean().optional(),
});

settingsRouter.post(
  '/settings/asr/keys',
  asyncHandler(async (req, res) => {
    const body = parseBody(AsrKeyInput, req.body);
    const key = addAsrPoolKey({
      label: body.label,
      baseUrl: body.baseUrl,
      model: body.model,
      apiKey: body.apiKey,
      persist: body.persist,
      enabled: body.enabled,
    });
    tightenPermissions();
    res.json({ key, asr: readAsrSettings() });
  }),
);

const AsrKeyPatch = z.object({
  label: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl.optional(),
  model: z.string().max(120).optional(),
  apiKey: z.string().max(400).optional(),
  persist: z.boolean().optional(),
  enabled: z.boolean().optional(),
});

// 注意：静态的 /order 必须注册在 /:id 之前，否则 "order" 会被当成线路 id
settingsRouter.put(
  '/settings/asr/keys/order',
  asyncHandler(async (req, res) => {
    const body = parseBody(z.object({ ids: z.array(z.string().max(60)).max(40) }), req.body);
    reorderAsrPoolKeys(body.ids.filter((id) => id !== 'env'));
    res.json({ ok: true, asr: readAsrSettings() });
  }),
);

settingsRouter.put(
  '/settings/asr/keys/:id',
  asyncHandler(async (req, res) => {
    if (req.params.id === 'env') throw new ConfigError('环境变量里的线路请改 .env，界面上不能编辑');
    try {
      const key = updateAsrPoolKey(req.params.id, parseBody(AsrKeyPatch, req.body));
      res.json({ key, asr: readAsrSettings() });
    } catch (err) {
      if (/不存在/.test((err as Error).message)) throw new NotFoundError((err as Error).message);
      throw err;
    }
  }),
);

settingsRouter.delete(
  '/settings/asr/keys/:id',
  asyncHandler(async (req, res) => {
    if (req.params.id === 'env') throw new ConfigError('环境变量里的线路请改 .env');
    if (!deleteAsrPoolKey(req.params.id)) throw new NotFoundError('这条线路不存在');
    res.json({ ok: true, asr: readAsrSettings() });
  }),
);

settingsRouter.post(
  '/settings/asr/keys/:id/reset',
  asyncHandler(async (req, res) => {
    if (req.params.id === 'env') throw new ConfigError('环境变量里的线路不需要恢复');
    resetAsrPoolKey(req.params.id);
    res.json({ ok: true, asr: readAsrSettings() });
  }),
);

/** 用内置测试音真实调用转录接口，验证某条线路连通性 */
settingsRouter.post(
  '/settings/asr/keys/:id/test',
  asyncHandler(async (req, res) => {
    const candidate = asrCandidateById(req.params.id);
    if (!candidate) throw new ConfigError('这条线路还没有可用的 Key，请重新填写');
    const result = await pingAsr(candidate);
    res.json(result);
  }),
);

/** 测试表单里正在填的值（尚未保存），没填 Key 时回落到已保存线路 */
settingsRouter.post(
  '/settings/asr/test',
  asyncHandler(async (req, res) => {
    const body = parseBody(
      z.object({ keyId: z.string().max(60).optional(), baseUrl: upstreamBaseUrl.optional(),
        model: z.string().max(120).optional(), apiKey: z.string().max(400).optional() }),
      req.body,
    );
    let config: { baseUrl: string; apiKey: string; model: string; keyId?: string | null };
    if (!body.apiKey && body.keyId) {
      const saved = asrCandidateById(body.keyId);
      if (!saved) throw new ConfigError('这条线路还没有可用的 Key，请重新填写');
      config = {
        baseUrl: body.baseUrl || saved.baseUrl,
        model: body.model || saved.model,
        apiKey: saved.apiKey,
        keyId: saved.keyId,
      };
    } else {
      if (!body.baseUrl || !body.model || !body.apiKey) {
        throw new ConfigError('请先填写 Base URL、模型名与 API Key');
      }
      config = { baseUrl: body.baseUrl, model: body.model, apiKey: body.apiKey };
    }
    const result = await pingAsr(config);
    res.json(result);
  }),
);

const SettingsInput = z.object({
  baseUrl: upstreamBaseUrl.optional(),
  model: z.string().max(120).optional(),
  apiKey: z.string().max(400).optional(),
  providerId: z.string().max(40).optional(),
  displayName: z.string().max(40).optional(),
  goalNote: z.string().max(300).optional(),
});

/**
 * 兼容旧版设置页：填了 Key 就当成「新增一条线路」。
 * 新的界面走 /settings/keys，这里保留是为了脚本与旧书签不失效。
 */
settingsRouter.put(
  '/settings',
  asyncHandler(async (req, res) => {
    const body = parseBody(SettingsInput, req.body);

    if (body.apiKey && body.apiKey.trim()) {
      const baseUrl = (body.baseUrl ?? getSetting('llm.baseUrl') ?? '').trim();
      const model = (body.model ?? getSetting('llm.model') ?? '').trim();
      if (!baseUrl || !model) throw new ConfigError('新增线路需要 Base URL 与模型名');
      addPoolKey({ providerId: body.providerId, baseUrl, model, apiKey: body.apiKey, label: '默认线路' });
    } else {
      if (body.baseUrl !== undefined) setSetting('llm.baseUrl', body.baseUrl.trim().replace(/\/+$/, ''));
      if (body.model !== undefined) setSetting('llm.model', body.model.trim());
      if (body.providerId !== undefined) setSetting('llm.provider', body.providerId.trim());
    }

    if (body.displayName !== undefined || body.goalNote !== undefined) {
      updateProfile(currentUserId(), {
        ...(body.displayName !== undefined ? { displayName: body.displayName } : {}),
        ...(body.goalNote !== undefined ? { goalNote: body.goalNote } : {}),
      });
    }

    res.json({ profile: ensureProfile(), llm: readLlmSettings() });
  }),
);

const KeyInput = z.object({
  providerId: z.string().max(40).optional(),
  label: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl,
  model: z.string().max(120),
  apiKey: z.string().max(400),
  persist: z.boolean().optional(),
  enabled: z.boolean().optional(),
  priority: z.number().int().min(0).max(9999).optional(),
});

settingsRouter.post(
  '/settings/keys',
  asyncHandler(async (req, res) => {
    const body = parseBody(KeyInput, req.body);
    const key = addPoolKey({
      providerId: body.providerId,
      label: body.label,
      baseUrl: body.baseUrl,
      model: body.model,
      apiKey: body.apiKey,
      persist: body.persist,
      enabled: body.enabled,
      priority: body.priority,
    });
    tightenPermissions();
    res.json({ key, llm: readLlmSettings() });
  }),
);

const KeyPatch = z.object({
  providerId: z.string().max(40).optional(),
  label: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl.optional(),
  model: z.string().max(120).optional(),
  apiKey: z.string().max(400).optional(),
  persist: z.boolean().optional(),
  enabled: z.boolean().optional(),
  priority: z.number().int().min(0).max(9999).optional(),
});

const OrderInput = z.object({ ids: z.array(z.string().max(60)).max(40) });

// 注意：静态的 /order 必须注册在 /:id 之前，否则 "order" 会被当成线路 id，
// 落到 updatePoolKey('order') 并报「这条线路不存在」（与 /settings/asr/keys/order 同理）。
settingsRouter.put(
  '/settings/keys/order',
  asyncHandler(async (req, res) => {
    const body = parseBody(OrderInput, req.body);
    reorderPoolKeys(body.ids.filter((id) => id !== 'env'));
    res.json({ ok: true, llm: readLlmSettings() });
  }),
);

settingsRouter.put(
  '/settings/keys/:id',
  asyncHandler(async (req, res) => {
    const body = parseBody(KeyPatch, req.body);
    const id = req.params.id;
    if (id === 'env') throw new ConfigError('环境变量里的 Key 请改 .env，界面上不能编辑');
    try {
      const key = updatePoolKey(id, body);
      res.json({ key, llm: readLlmSettings() });
    } catch (err) {
      if (/不存在/.test((err as Error).message)) throw new NotFoundError((err as Error).message);
      throw err;
    }
  }),
);

settingsRouter.delete(
  '/settings/keys/:id',
  asyncHandler(async (req, res) => {
    if (req.params.id === 'env') throw new ConfigError('环境变量里的 Key 请改 .env');
    const ok = deletePoolKey(req.params.id);
    if (!ok) throw new NotFoundError('这条线路不存在');
    res.json({ ok, llm: readLlmSettings() });
  }),
);

settingsRouter.post(
  '/settings/keys/:id/reset',
  asyncHandler(async (req, res) => {
    if (req.params.id === 'env') throw new ConfigError('环境变量里的 Key 不需要恢复');
    resetPoolKey(req.params.id);
    res.json({ ok: true, llm: readLlmSettings() });
  }),
);

/** 资源包：账户级 token 赠款/购买包，只记模型范围 + 总额快照 + 到期，余量按真实消耗估算 */
const PackInput = z.object({
  label: z.string().min(1).max(60),
  /** 模型名；'*' 表示所有按 token 计费的基础模型 */
  model: z.string().max(120).optional(),
  initialTokens: z.number().int().min(1).max(1_000_000_000_000),
  expiresAt: z.string().min(8).max(40),
  note: z.string().max(200).optional().nullable(),
  enabled: z.boolean().optional(),
});

const PackPatch = PackInput.partial();

settingsRouter.post(
  '/settings/packs',
  asyncHandler(async (req, res) => {
    const body = parseBody(PackInput, req.body);
    try {
      const pack = addPack({ ...body, model: body.model ?? '*' });
      res.json({ pack, llm: readLlmSettings() });
    } catch (err) {
      if (/不存在|请填写|要填|过期|格式不对/.test((err as Error).message)) throw new ConfigError((err as Error).message);
      throw err;
    }
  }),
);

settingsRouter.put(
  '/settings/packs/:id',
  asyncHandler(async (req, res) => {
    const body = parseBody(PackPatch, req.body);
    try {
      const pack = updatePack(req.params.id, body);
      res.json({ pack, llm: readLlmSettings() });
    } catch (err) {
      if (/不存在/.test((err as Error).message)) throw new NotFoundError((err as Error).message);
      if (/请填写|要填|过期|格式不对/.test((err as Error).message)) throw new ConfigError((err as Error).message);
      throw err;
    }
  }),
);

settingsRouter.delete(
  '/settings/packs/:id',
  asyncHandler(async (req, res) => {
    const ok = deletePack(req.params.id);
    if (!ok) throw new NotFoundError('这个资源包不存在');
    res.json({ ok, llm: readLlmSettings() });
  }),
);

/** 把一条号池线路转成可调用的配置 */
function configFromKey(id: string, overrides: { model?: string; baseUrl?: string } = {}): LlmConfig {
  if (id === 'env') {
    const { config } = resolveLlmConfig();
    if (!config) throw new ConfigError('环境变量里没有可用的 Key');
    return { ...config, pool: false };
  }
  const candidate = candidateById(id);
  if (!candidate) throw new ConfigError('这条线路还没有可用的 Key，请重新填写');
  const provider = providerById(candidate.providerId) ?? providerForBaseUrl(candidate.baseUrl);
  return {
    baseUrl: (overrides.baseUrl || candidate.baseUrl).trim().replace(/\/+$/, ''),
    apiKey: candidate.apiKey,
    model: (overrides.model || candidate.model).trim(),
    timeoutMs: 20_000,
    jsonMode: provider ? provider.jsonMode : true,
    // 测试不参与号池轮换（不会切到别的线路），但成功/失败会如实记到这条线路上：
    // 测出 Key 无效就该显示失效，避免「横幅报错、状态却写着可用」的矛盾
    keyId: candidate.keyId,
    pool: false,
  };
}

const TestInput = z.object({
  keyId: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl.optional(),
  model: z.string().max(120).optional(),
  apiKey: z.string().max(400).optional(),
  providerId: z.string().max(40).optional(),
});

/** 用「表单里正在填的值」拼一个待测配置；没填的字段回落到已保存配置 */
function candidateConfig(
  input: {
    baseUrl?: string;
    model?: string;
    apiKey?: string;
    providerId?: string;
    timeoutMs?: number;
  },
  fallbackTimeout = 20_000,
): LlmConfig | null {
  const { config } = resolveLlmConfig();
  const baseUrl = (input.baseUrl || config?.baseUrl || '').trim().replace(/\/+$/, '');
  const apiKey = (input.apiKey || config?.apiKey || '').trim();
  const model = (input.model || config?.model || '').trim();
  if (!baseUrl || !apiKey || !model) return null;
  const provider = providerById(input.providerId) ?? providerForBaseUrl(baseUrl);
  return {
    baseUrl,
    apiKey,
    model,
    timeoutMs: input.timeoutMs ?? fallbackTimeout,
    jsonMode: provider ? provider.jsonMode : true,
    pool: false,
  };
}

settingsRouter.post(
  '/settings/keys/:id/test',
  asyncHandler(async (req, res) => {
    const result = await pingLlm(configFromKey(req.params.id));
    res.json(result);
  }),
);

settingsRouter.post(
  '/settings/test',
  asyncHandler(async (req, res) => {
    const body = parseBody(TestInput, req.body);
    // 表单里没填 Key 时，允许直接用已保存线路的 Key 测试，避免把 Key 再贴一遍
    if (!body.apiKey && body.keyId) {
      const result = await pingLlm(configFromKey(body.keyId, { model: body.model, baseUrl: body.baseUrl }));
      res.json(result);
      return;
    }
    const candidate = candidateConfig(body);
    if (!candidate) throw new ConfigError('请先填写 Base URL、模型名与 API Key');
    const result = await pingLlm(candidate);
    res.json(result);
  }),
);

const ModelsInput = z.object({
  keyId: z.string().max(60).optional(),
  baseUrl: upstreamBaseUrl.optional(),
  apiKey: z.string().max(400).optional(),
  providerId: z.string().max(40).optional(),
});

/**
 * 拉取该平台的模型列表（OpenAI 的 GET /models）。
 * 魔搭的模型 ID 是 `Qwen/Qwen3-8B-Instruct` 这种，靠猜容易填错，直接问服务端最稳。
 */
settingsRouter.post(
  '/settings/models',
  asyncHandler(async (req, res) => {
    const body = parseBody(ModelsInput, req.body);
    const provider = providerById(body.providerId);

    let baseUrl = (body.baseUrl || '').trim().replace(/\/+$/, '');
    let apiKey = (body.apiKey || '').trim();

    if (body.keyId && (!baseUrl || !apiKey)) {
      const candidate = candidateById(body.keyId);
      if (candidate) {
        baseUrl = baseUrl || candidate.baseUrl;
        apiKey = apiKey || candidate.apiKey;
      }
    }
    if (!baseUrl || !apiKey) {
      const { config } = resolveLlmConfig();
      baseUrl = baseUrl || (config?.baseUrl ?? provider?.baseUrl ?? '');
      apiKey = apiKey || (config?.apiKey ?? '');
    }

    if (!baseUrl) throw new ConfigError('请先填写 Base URL');
    if (!apiKey) throw new ConfigError('拉取模型列表需要 API Key');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15_000);
    try {
      const response = await fetch(`${baseUrl}/models`, {
        headers: { authorization: `Bearer ${apiKey}` },
        signal: controller.signal,
      });
      if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new UpstreamError(`该平台没有返回模型列表（${response.status}）`, {
          hint: '可以手动填写模型名，或点上面的预设按钮用推荐模型',
          snippet: redactSecret(text.slice(0, 200)),
        });
      }
      const data = (await response.json()) as { data?: Array<{ id?: string }> };
      const ids = (data.data ?? [])
        .map((item) => item.id)
        .filter((id): id is string => Boolean(id))
        .sort((a, b) => a.localeCompare(b));
      res.json({ models: ids, count: ids.length });
    } catch (error) {
      if (error instanceof UpstreamError) throw error;
      throw new UpstreamError('连不上这个 Base URL，检查地址是否写错或需要代理', {
        detail: (error as Error).message,
      });
    } finally {
      clearTimeout(timer);
    }
  }),
);

settingsRouter.put(
  '/profile',
  asyncHandler(async (req, res) => {
    const body = parseBody(SettingsInput, req.body);
    const profile = updateProfile(currentUserId(), {
      ...(body.displayName !== undefined ? { displayName: body.displayName } : {}),
      ...(body.goalNote !== undefined ? { goalNote: body.goalNote } : {}),
    });
    res.json({ profile });
  }),
);
