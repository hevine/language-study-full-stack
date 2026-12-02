/**
 * 上游服务地址（LLM / ASR 的 baseUrl）安全校验 —— 整体评审 H-2 的修复。
 *
 * 威胁模型：settings 的 test / models 接口会用「请求体里的 baseUrl」发起服务端请求，
 * 并把上游错误片段回显给调用方；多用户形态下等于开放了一个内网 / 云元数据探测口。
 *
 * 信任边界（与 DECISIONS.md D-003 一致）：
 *   · 单机游客形态（AUTH_REQUIRED=false，默认）：本机用户对整台机器有完全处置权，
 *     Ollama / one-api / 本地 ASR 等私网地址是 README 承诺的合法用法，只做基础校验；
 *   · 强制登录形态（AUTH_REQUIRED=true）：额外拒绝环回 / 私网 / 链路本地 /
 *     云元数据网段的 IP 字面量与 localhost 族主机名。
 *
 * 边界说明：
 *   · 本地 ASR 兜底线路（http://127.0.0.1:8108/v1）由服务端内部写入号池
 *     （services/localAsr.ts），不经过路由层的这份校验，不受影响；
 *   · 既有存量线路不做追溯；环境变量里的线路属运维自配，同样不经此校验；
 *   · DNS 重绑定（公网域名解析到私网 IP）不在本次防护范围，若将来需要，
 *     在 fetch 前对解析结果做同一份网段判断即可。
 */
import net from 'node:net';
import { z } from 'zod';
import { env } from '../config/env';

function privateIpv4Problem(host: string): string | null {
  if (net.isIP(host) !== 4) return null;
  const parts = host.split('.').map(Number);
  const [a, b] = parts;
  const private_ =
    a === 0 || // 0.0.0.0/8（含 0.0.0.0）
    a === 10 || // 10/8
    a === 127 || // 127/8 环回
    (a === 100 && b >= 64 && b <= 127) || // 100.64/10 CGNAT
    (a === 169 && b === 254) || // 169.254/16 链路本地 + 云元数据
    (a === 172 && b >= 16 && b <= 31) || // 172.16/12
    (a === 192 && b === 168) || // 192.168/16
    (a === 198 && (b === 18 || b === 19)); // 198.18/15 基准测试保留
  return private_ ? `不允许指向内网 / 保留地址（${host}）` : null;
}

function privateIpv6Problem(host: string): string | null {
  if (net.isIP(host) !== 6) return null;
  const lower = host.toLowerCase();
  if (lower === '::' || lower === '::1') return `不允许指向本机地址（${host}）`;
  if (lower.startsWith('::ffff:')) return `请直接使用 IPv4 地址，不要用 IPv4 映射形式（${host}）`;
  // fc00::/7 唯一本地地址（fc00-fdff）、fe80::/10 链路本地（fe80-febf）
  if (/^f[cd][0-9a-f]{0,3}:/.test(lower) || /^fe[89ab][0-9a-f]:/.test(lower)) {
    return `不允许指向内网 / 链路本地地址（${host}）`;
  }
  return null;
}

/** 有问题返回给用户看的原因，没问题返回 null */
export function upstreamUrlProblem(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return '地址格式不正确，需要带上协议，例如 https://api.example.com/v1';
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return '只支持 http(s) 协议';
  if (url.username || url.password) return '地址里不要携带用户名密码，凭据请填在 API Key 输入框';
  if (!env.auth.required) return null; // 单机游客形态：基础校验到此为止

  // WHATWG URL 会把 0x7f.1 / 127.1 这类写法归一化成点分 IPv4，直接判断即可
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (host === 'localhost' || host.endsWith('.localhost')) {
    return `强制登录形态下不允许指向本机地址（${host}）`;
  }
  return privateIpv4Problem(host) ?? privateIpv6Problem(host);
}

/** 供路由 zod schema 复用：非法时转成 400 的字段级错误 */
export const upstreamBaseUrl = z
  .string()
  .max(300)
  .superRefine((value, ctx) => {
    const problem = upstreamUrlProblem(value);
    if (problem) ctx.addIssue({ code: z.ZodIssueCode.custom, message: problem });
  });
