/**
 * LlmPort 的进程内实现：直接复用主项目已打磨过的号池 / 重试 / JSON 修复能力。
 *
 * 这里什么都不重写 —— 号池轮换、截断加预算重试、JSON 抢救全在 services/llm.ts 里，
 * 那些是踩过坑换来的，重写一遍只会把坑再踩一遍。
 */
import { randomUUID } from 'node:crypto';
import type { LlmPort } from '../ports';
import { logger } from '../../lib/logger';
import { providerForBaseUrl } from '../../content/llmProviders';
import { insertRun } from '../../repositories/aiBank';
import { chat, chatJson, resolveLlmConfig, type LlmConfig } from '../../services/llm';

/**
 * Agent 侧模型调用也要落 token 台账（kind = tag）。
 * 资源包余量是按 ai_gen_runs 的真实消耗估算的，不记账等于这些调用在本地口径里「隐身」，
 * 会让余量看起来比实际多。user_id 固定 agent：这是系统级消耗，不属于任何学生。
 */
const AGENT_ACCOUNT = 'agent';

function recordUsage(tag: string, config: LlmConfig, latencyMs: number): void {
  const usage = config.usage;
  if (!usage || usage.totalTokens <= 0) return;
  try {
    insertRun({
      userId: AGENT_ACCOUNT,
      cacheKey: `agent:${tag}:${randomUUID()}`,
      language: 'multi',
      kind: tag,
      levelId: 'agent',
      topic: '',
      planId: null,
      dayId: null,
      model: config.usedModel ?? config.model,
      provider: providerForBaseUrl(config.baseUrl)?.name ?? '自定义接口',
      promptTokens: usage.promptTokens,
      completionTokens: usage.completionTokens,
      totalTokens: usage.totalTokens,
      latencyMs,
      items: [],
      newCount: 0,
    });
  } catch (err) {
    logger.warn('agent 用量记账失败（不影响生成）', { tag, err: (err as Error).message });
  }
}

export function createLlmPort(): LlmPort {
  return {
    async json(req) {
      const { config } = resolveLlmConfig();
      if (!config) {
        throw new Error('还没有配置大模型：到「设置 → 模型 Key」填一条 OpenAI 兼容线路');
      }
      const startedAt = Date.now();
      const data = await chatJson(
        config,
        [
          { role: 'system', content: req.system },
          { role: 'user', content: req.user },
        ],
        req.schema,
        {
          temperature: req.temperature ?? 0.4,
          maxTokens: req.maxTokens ?? 2000,
          // Agent 的每一步都挡在用户面前等，默认走低延迟交互档：
          // 排除视觉专用线路、关闭思维链、思考不可关的线路垫后
          profile: req.profile ?? 'interactive',
          thinking: req.thinking,
        },
      );
      recordUsage(req.tag, config, Date.now() - startedAt);
      return { data, tokens: config.usage?.totalTokens ?? 0 };
    },

    async text(req) {
      const { config } = resolveLlmConfig();
      if (!config) {
        throw new Error('还没有配置大模型：到「设置 → 模型 Key」填一条 OpenAI 兼容线路');
      }
      const startedAt = Date.now();
      const text = await chat(
        config,
        [
          { role: 'system', content: req.system },
          { role: 'user', content: req.user },
        ],
        {
          temperature: 0.5,
          maxTokens: req.maxTokens ?? 1200,
          profile: req.profile ?? 'interactive',
          thinking: req.thinking,
        },
      );
      recordUsage(req.tag, config, Date.now() - startedAt);
      return { text, tokens: config.usage?.totalTokens ?? 0 };
    },
  };
}
