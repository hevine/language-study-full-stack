# 外语考证宝典 · 整体代码评审报告

- 评审日期：2026-12-02
- 评审范围：当前工作区（含未提交改动，分支 `main`，领先远端 1 个提交）
- 评审方式：安全最佳实践专项（security-best-practices：Express / React / FastAPI / Electron）+ 架构与工程质量走查
- 证据约定：所有结论均给出 `文件:行号`；行号以评审当日工作区为准，后续改动可能漂移
- 限制说明：本报告基于静态阅读，未做动态渗透测试；标注「多用户部署」的风险在当前默认单机形态下不触发

---

## 0. 执行摘要

这是一个**工程质量显著高于典型个人项目**的本地优先（local-first）备考应用：自研鉴权栈（scrypt + 严格 HS256 JWT）、密钥全链路加密（AES-256-GCM + 主密钥外置）、SQL 全参数化、文件服务全防线、前端零 XSS 逃生舱口。**没有发现可被远程匿名攻击者直接利用的严重漏洞。**

风险集中在**部署姿态与多用户授权**两处：

1. 设置 / Key 池管理端点没有角色控制（H-1）——一旦开放注册多人使用，任何注册用户可改全局模型 Key；
2. 数个端点接受请求体中的任意 `baseUrl` 发起服务端请求（H-2），构成 SSRF 面；
3. 默认 `AUTH_REQUIRED=false` 与 `HOST=0.0.0.0` 组合时等于无鉴权开放（M-1）。

单机默认形态（`127.0.0.1` + 游客模式）下以上均不构成实际威胁，项目注释与 `.env.example` 对此有清晰自觉。风险的本质是：**代码按「单机信任模型」设计，但已具备多用户能力（注册 / 扫码 / 角色 / 审计），两者的边界尚未补齐。**

| 严重度 | 数量 | 编号 |
|---|---|---|
| High | 2 | H-1, H-2 |
| Medium | 4 | M-1 ~ M-4 |
| Low | 4 | L-1 ~ L-4 |
| 信息项 | 3 | I-1 ~ I-3 |

---

## 1. 项目定位与技术栈

**一句话定位**：输入当前水平与目标分数，自动生成逐日备考计划与每日背诵 / 朗读 / 听力 / 口语材料的多语种（英 / 日 / 韩）考证学习工具。

| 层 | 技术 | 版本 / 说明 |
|---|---|---|
| 语言 | TypeScript / Python | TS 5.5（`type: module`）、Python 3.13（local-asr venv） |
| 运行时 | Node | `engines >= 24`（`package.json:8`） |
| 后端 | Express | ^4.19.2（含 CVE-2024-29041 修复） |
| 数据库 | SQLite（better-sqlite3 ^11.3） | WAL + 外键 + `secure_delete`，SQL 文件顺序迁移 |
| 前端 | React 18 + Vite 5 | SPA，构建产物由后端同进程托管 |
| 桌面 | Electron | 复用 `server/src` 模块，IPC 直连不走 HTTP |
| AI | OpenAI 兼容协议 | 多平台 Key 号池（智谱 / 混元 / 魔搭 / DeepSeek / 自定义） |
| 语音 | edge-tts（Python venv）+ 本地 SenseVoice/FunASR | 本地 ASR 仅监听回环 |
| 校验 | zod ^3.23 | 路由边界统一 `parseBody` |

---

## 2. 架构设计

### 2.1 总体形态

```
┌────────────────────────── 浏览器 SPA (web/, Vite 5199) ──────────────────────────┐
│  api.ts：access token 仅内存 + HttpOnly Cookie 静默刷新 + 单飞合并 401 重试        │
└──────────────┬──────────────────────────────────────────────┬───────────────────┘
               │ /api（同源；dev 走 Vite proxy）               │ Electron（可替代 HTTP）
┌──────────────▼──────────────────────────────────────────────┼───────────────────┐
│ Node 单进程 (server/src, Express 4399)                       │ electron/main.ts  │
│                                                              │  · SessionOrchestrator
│  requestContext(requestId)                                   │  · LoopStore(独立 SQLite)
│   → requestScope(ALS 账号归属)                                │  · standalone 运行时
│   → 安全头 → CORS(显式白名单) → json(1mb)                     │  直接 import server/src，
│   → [可选 enforceAuth] → 20+ 业务 Router                     │  不经过网络栈
│                                                              │                   │
│  routes/ ──► services/ ──► repositories/ ──► db/ (SQLite)    │                   │
│     │            │                                            │                   │
│     │            ├─ llm 号池(keyPool: AES-GCM 密文, 冷却调度)  │                   │
│     │            ├─ aiGen / explain* (生成→字幕→分镜→TTS→ffmpeg)                  │
│     │            ├─ asr 号池 + localAsr(按需拉起 Python 子进程) │                   │
│     │            └─ edgeTts (python venv 子进程)               │                   │
│     └─ agent/（Lingua Agent 子系统，见 2.3）                   │                   │
└──────────────────────────────────────────────────────────────┴───────────────────┘
               │ 127.0.0.1:8108
┌──────────────▼────────────────┐   ┌──────────────────────────────────────────┐
│ local-asr/server.py (FastAPI) │   │ .data/（0700）：app.db + .llmkey/.authkey │
│ SenseVoice+VAD，仅转写接口     │   │ （均 0600，密钥永不入库）                  │
└───────────────────────────────┘   └──────────────────────────────────────────┘
```

### 2.2 请求处理分层与横切链

- **中间件顺序**（[server/src/app.ts:13-57](../server/src/app.ts)）：`requestContext`（requestId 贯穿日志）→ `requestScopeMiddleware`（AsyncLocalStorage 建立数据归属作用域）→ 安全头（nosniff / XFO / Referrer-Policy）→ CORS（生产关闭跨源、开发仅放行 Vite 端口）→ `express.json({limit:'1mb'})` → `/api` 路由 → SPA 静态托管与回退 → 统一 404 / 错误处理（不泄栈）。
- **分层职责清晰**：routes 只做校验（zod `parseBody`，[server/src/lib/http.ts:19-30](../server/src/lib/http.ts)）与编排；services 承载业务与外部集成；repositories 全部经 `currentUserId()` 隐式取归属；db 层做迁移与连接治理（[server/src/db/index.ts:11-63](../server/src/db/index.ts)）。
- **账号隔离的架构决策**：用 `AsyncLocalStorage` 把「当前用户」沿异步链隐式传递，避免污染 60+ 仓储函数签名（[server/src/auth/requestScope.ts:1-10](../server/src/auth/requestScope.ts) 头注释完整记录了动机与取舍）——这是本项目最有代表性的架构决策，代价是「无作用域时回落 `local`」，见 M-1/M-3。
- **错误模型**：分类错误（`ValidationError/UnauthorizedError/UpstreamError…`）→ `toErrorPayload` 统一结构（code + requestId），5xx 只在非生产记栈（[server/src/middleware/errorHandler.ts:10-23](../server/src/middleware/errorHandler.ts)）。

### 2.3 Agent 子系统（Lingua Agent）

- **core 编排链**：`runAgent` 串联 路由 → 规划 → 执行 → 校验（[server/src/agent/core/index.ts:59-85](../server/src/agent/core/index.ts)）；`router` 用 bigram 相似度把自然语言请求路由到场景，低置信度反问（[server/src/agent/core/router.ts:36-78](../server/src/agent/core/router.ts)）；`executor` 对工具调用做超时 / 重试 / 中断（[server/src/agent/core/executor.ts:61-98](../server/src/agent/core/executor.ts)）。
- **场景即数据**：`scenes/*.json` + `lang/{en,ja,ko}/lang.json`，场景与文案外置，新增语言不改核心代码。
- **双运行时**：HTTP 进程内运行时（`adapters/inprocess.ts`）与 Electron 直连运行时（`standalone/`，自带独立 SQLite 与 LLM/ASR 适配，[electron/main.ts:17-19](../electron/main.ts)）——同一套 core 两种宿主，为「拆独立进程只改反代」预留（[server/src/agent/routes.ts:1-6](../server/src/agent/routes.ts)）。
- **会话编排**：`SessionOrchestrator` 多任务队列 + SSE 事件流（`/agent/sessions/:id/run`）。

### 2.4 内容与 AI 生成体系

- `content/` 内置四语种考纲词库 / 语法 / 题库（演示模式离线可用）；`catalog/` 维护真实考期日历（JLPT / TOEFL）。
- 大模型模式：`services/aiGen.ts` 按当日主题生成材料；`explain*` 系列构成讲解视频管线（脚本 → 字幕 → 分镜 → TTS → ffmpeg 导出，带渲染版本失效机制 [server/src/services/explainExport.ts:56-78](../server/src/services/explainExport.ts)）。
- **Key 号池**是系统级共享资源（刻意不随账号隔离，理由见 [server/src/services/keyPool.ts:18-24](../server/src/services/keyPool.ts) 注释）：多线路按优先级调度、失败冷却、AES-256-GCM 落库、`persist=0` 仅内存。

### 2.5 认证体系

本地账密（scrypt）+ 微信 / 钉钉扫码（票据三段式：`qr/start` → 官方回调改票据状态 → `qr/exchange` 兑换令牌）+ 游客数据认领（`claim-guest` 事务性整体搬迁）。令牌模型：15 分钟 access（仅内存）+ 30 天轮换 refresh（HttpOnly Cookie，Path=/api/auth）。

### 2.6 部署形态

- 开发：Vite(5199) + tsx watch(4399)，`concurrently` 编排，`predev` 先跑 node 版本守卫。
- 生产：`npm run build && npm start`，Express 同进程托管 `dist/web`。
- 桌面：Electron 直跑 standalone 运行时，`userData` 存独立 loop 库与音频。

---

## 3. 亮点（值得保持与沉淀的实践）

| # | 亮点 | 证据 |
|---|---|---|
| P-1 | **自研鉴权栈质量高**：scrypt(N=2¹⁵)+随机盐+`timingSafeEqual`；手写 HS256 JWT 先验签后解析、严格校验 `alg/iss/aud/exp/nbf`，杜绝算法混淆 | [server/src/auth/crypto.ts:31-71](../server/src/auth/crypto.ts)、[server/src/auth/jwt.ts:60-95](../server/src/auth/jwt.ts) |
| P-2 | **令牌传输模型正确**：access 仅存前端内存；refresh 走 HttpOnly+SameSite=Lax 且 Path 锁定 `/api/auth`（业务接口拿不到）；前端 401 单飞合并刷新 | [server/src/middleware/auth.ts:34-45](../server/src/middleware/auth.ts)、[web/src/api.ts:82-140](../web/src/api.ts) |
| P-3 | **AsyncLocalStorage 请求作用域**：无侵入实现 60+ 仓储点的账号隔离，决策动机文档化在源码注释 | [server/src/auth/requestScope.ts](../server/src/auth/requestScope.ts) |
| P-4 | **密钥全链路治理**：AES-256-GCM 加密落库、主密钥外置（env > 0600 文件）、界面只回掩码+不可逆指纹、日志统一脱敏（key 名与正则双保险）、`secure_delete`、目录 0700/文件 0600 收紧 | [server/src/lib/secret.ts](../server/src/lib/secret.ts)、[server/src/lib/logger.ts:12-21](../server/src/lib/logger.ts)、[server/src/db/index.ts:17](../server/src/db/index.ts) |
| P-5 | **SQL 纪律**：全部参数化占位符；动态片段仅限白名单列名 / 常量表名 / `?` 串；`LIMIT` 插值前有 `Math.min/max` 钳制（抽查 `auth.ts:204,608`、`aiBank.ts:287`、`plans.ts:239`、`materials.ts:114` 均安全） | repositories/ 全目录 |
| P-6 | **文件服务四道防线**：ID 字符集白名单、扩展名 allowlist、服务端路径拼装（客户端只见 ID）、按用户分目录；TTS 文件用 `^[a-f0-9]{20}\.mp3$` 硬校验 | [server/src/repositories/listening.ts:75-80](../server/src/repositories/listening.ts)、[server/src/agent/adapters/media.ts:111-115](../server/src/agent/adapters/media.ts) |
| P-7 | **上传防线**：raw bytes + 25MB 双重上限 + `safeName` 剥离路径分量 + 扩展名白名单；录音仓带 7 天 TTL 自动清理 | [server/src/routes/asr.ts:20-43](../server/src/routes/asr.ts)、[server/src/services/agentAudio.ts:49-117](../server/src/services/agentAudio.ts) |
| P-8 | **OAuth 票据流设计**：state 只存哈希比对、票据绑定渠道、状态机 + 过期校验、回调 URL 只带 ticketId 不带凭证（secret 留 sessionStorage）、审计事件齐全 | [server/src/services/auth.ts:585-619](../server/src/services/auth.ts)、[web/src/pages/AuthCallback.tsx:30-39](../web/src/pages/AuthCallback.tsx) |
| P-9 | **子进程纪律**：可执行路径固定、参数数组化（无 shell 拼接）、超时 SIGKILL、stderr 截断防内存膨胀、detached + 探活复用避免重复拉起 | [server/src/services/explainExport.ts:80-114](../server/src/services/explainExport.ts)、[server/src/services/localAsr.ts:194-247](../server/src/services/localAsr.ts) |
| P-10 | **前端零 XSS 逃生舱**：`web/src` 全量 grep 无 `dangerouslySetInnerHTML/innerHTML/document.write`；LLM 产物走 React 默认转义渲染 | web/src 全目录 |
| P-11 | **配置即文档**：`.env.example` 每个安全项都有「为什么 + 怎么生成 + 风险提示」，zod 启动期校验失败直接拒启 | [.env.example](../.env.example)、[server/src/config/env.ts:75-84](../server/src/config/env.ts) |
| P-12 | **运行时韧性**：LLM/ASR/OAuth 全部 AbortController 超时；号池失败冷却与画像化派发预览；登录锁定 + 固定窗口限流；错误分类带 hint | [server/src/services/llm.ts:442-459](../server/src/services/llm.ts)、[server/src/middleware/auth.ts:171-208](../server/src/middleware/auth.ts) |
| P-13 | **Electron 基线正确**：`contextIsolation: true` + `nodeIntegration: false`，preload 经 contextBridge 暴露白名单 API | [electron/main.ts:110-129](../electron/main.ts)、[electron/preload.ts](../electron/preload.ts) |
| P-14 | **敏感文件不入库**：`.gitignore` 覆盖 `.env/.data/venv/模型/日志`，实测 git 追踪列表无任何密钥文件 | [.gitignore](../.gitignore) |

---

## 4. 风险点

> 严重度基于「当前默认单机形态 + 潜在多用户部署」双视角评估。H-1/H-2/M-1/M-2/M-3 在纯单机使用时**不构成实际威胁**。

### H-1 ｜设置与 Key 池管理端点缺少角色控制

- **严重度**：High（多用户部署条件触发）
- **位置**：[server/src/routes/settings.ts](../server/src/routes/settings.ts) 全文件（如 `PUT /settings` L266、`POST /settings/keys` L304、`DELETE /settings/keys/:id` L363、ASR 同族 L104-251）
- **证据**：`requireRole('admin')` 仅在 [server/src/routes/auth.ts:295-352](../server/src/routes/auth.ts) 的用户管理端点出现；settings 路由族在 [server/src/routes/index.ts:61](../server/src/routes/index.ts) 挂载时无任何角色守卫。而 Key 池是系统级共享资源（[server/src/services/keyPool.ts:18-24](../server/src/services/keyPool.ts)），且注册默认开放（`AUTH_ALLOW_REGISTER=true`，[server/src/config/env.ts:51](../server/src/config/env.ts)）。
- **影响**：多用户部署下，任何注册用户可增 / 删 / 改全局 LLM 与 ASR 线路、调整派发优先级、把线路指向自己的服务器，造成额度盗用与模型输出劫持（所有人共享同一 Key 池）。
- **修复建议**：settings 路由族的写操作（POST/PUT/DELETE）挂 `requireRole('admin')`；读操作（掩码视图）可保持登录可见。若产品上确需「人人可配」，请在 DECISIONS.md 记录该取舍。

### H-2 ｜请求体可控 `baseUrl` 构成 SSRF 面

- **严重度**：High（多用户/局域网部署）；单机本回环形态为 Medium
- **位置**：
  - [server/src/routes/settings.ts:476-530](../server/src/routes/settings.ts) `POST /api/settings/models`：`fetch(`${baseUrl}/models`)`，`baseUrl` 直接来自请求体，失败时回传上游响应片段（200 字符）；
  - [server/src/routes/settings.ts:440-463](../server/src/routes/settings.ts) `POST /api/settings/test`、L213-251 `POST /api/settings/asr/test`：以表单值直接发起携带 Bearer 的上游请求。
- **影响**：可让服务器向任意地址发起 GET/POST 并回显部分响应——探测内网服务、命中云元数据端点（169.254.169.254）、把保存的线路指向内网收集转发流量。当前服务默认只听回环，攻击者需先具备本机/局域网访问权或多用户账号。
- **修复建议**：对 `baseUrl` 做 scheme（仅 http/https）+ 主机 allowlist（`content/llmProviders` 预设 + 管理员显式添加的自定义域）；解析后拒绝环回 / 私网 / 链路本地 / 元数据地址；上游错误片段默认不回显（仅日志）。

### M-1 ｜默认配置组合：开放监听 + 游客模式 = 无鉴权全开放

- **严重度**：Medium（部署姿态风险）
- **位置**：[server/src/config/env.ts:20,38](../server/src/config/env.ts)（`HOST` 默认回环、`AUTH_REQUIRED` 默认 false）、[server/src/routes/index.ts:33-38](../server/src/routes/index.ts)
- **说明**：默认 `HOST=127.0.0.1` + 游客模式是合理的单机设计，`.env.example:4-6` 也有警示。但两处缺乏**联动防御**：用户仅把 `HOST` 改成 `0.0.0.0`（想给手机看）而忘开 `AUTH_REQUIRED` 时，全部业务接口（含设置、Key 管理、录音转写）对局域网匿名开放，且所有数据以 `local` 身份共享读写。
- **修复建议**：启动时检测 `HOST` 非回环且 `AUTH_REQUIRED=false` → 打印醒目警告或拒绝启动；或提供 `AUTH_REQUIRED=auto`（非回环监听时自动强制登录）。

### M-2 ｜Agent 会话 / 音频 / 作业对象缺归属校验，且会话无清理

- **严重度**：Medium
- **位置**：[server/src/agent/session/orchestrator.ts:27-55,198-200](../server/src/agent/session/orchestrator.ts)（`createSession` 存了 `userId` 但 `enqueue/getSession/run` 均不校验属主；全文件无 `sessions.delete`/过期清理）；[server/src/agent/routes.ts:77-86](../server/src/agent/routes.ts)（GET session 直接返回）；`/api/agent/audio/:id`（[server/src/agent/routes.ts:545-554](../server/src/agent/routes.ts) 附近）按 ID 取音频，未见 user 绑定。
- **缓解**：sessionId 为 12 位随机 hex（≈48bit 熵）+ 仅内存存储，暴力猜测不可行；音频 ID 有 `^aud_[a-z0-9]{6,24}$` 校验。实际利用需要 ID 泄露（日志 / 分享链接 / referer）。
- **影响**：多用户下凭泄露 ID 可跨账号读会话产物与录音（录音属敏感个人信息）；长驻进程会话 Map 只增不减。
- **修复建议**：orchestrator 各方法对比 `state.userId === currentUserId()`；给会话加 TTL（如 2h）定期清扫；音频元数据补 `userId` 并在读取时校验。

### M-3 ｜无效令牌静默降级为游客，可能造成数据误归属

- **严重度**：Medium
- **位置**：[server/src/middleware/auth.ts:79-96](../server/src/middleware/auth.ts)
- **说明**：`optionalAuthenticate` 对无效/过期令牌选择「降级游客继续放行」（注释解释了登录页需要 `/auth/config` 的原因）。在 `AUTH_REQUIRED=false` 的多用户场景，前端若未及时感知，后续写入全部落进 `local` 名下——数据看似「丢了」，实际进了游客账户，之后还需 `claim-guest` 搬迁。
- **修复建议**：保留降级，但让响应携带「令牌已失效」标记（如 `X-Auth-Degraded` 或 body 字段）；写操作端点对「带了令牌但无效」直接 401 而非写入 `local`。

### M-4 ｜限流与信任边界：进程内固定窗口，反代后失效/误伤

- **严重度**：Medium（部署演进风险）
- **位置**：[server/src/middleware/auth.ts:62-70,171-208](../server/src/middleware/auth.ts)
- **说明**：限流按 `action:ip` 存进程内存（单实例、重启清零，当前形态正确）。刻意不信任 `X-Forwarded-For` 防伪造（注释明确），但这意味着一旦部署到反代后，所有请求共享同一个 `req.ip`，登录限流会把全体用户锁在同一个 10 次/分钟桶里。代码已提示「网关层限流」，属已知取舍。
- **修复建议**：在 README/部署文档写死「置于反代后必须配置 `trust proxy` + 网关限流」；或在 env 增加 `TRUST_PROXY` 显式开关。

### L-1 ｜Electron 纵深防御缺口

- **严重度**：Low（renderer 仅加载本地内容，需先被攻破才可利用）
- **位置**：[electron/main.ts:99-107](../electron/main.ts)（`AUDIO_SAVE` 的 `ext` 未做白名单，含 `..` 或分隔符时 `path.join` 归一化后可越出音频目录）；[electron/main.ts:110-129](../electron/main.ts)（无 `will-navigate`/`setWindowOpenHandler` 拦截）；[electron/main.ts:48-50](../electron/main.ts)（`SESSION_ENQUEUE` 的 `input` 未过 zod 直接透传）。
- **修复建议**：`ext` 复用服务端 `ALLOWED_EXT` 同款正则；补导航拦截（仅允许 localhost 与 file:// 自身）；IPC 入参走与 HTTP 相同的 zod schema。

### L-2 ｜未设置 CSP

- **严重度**：Low
- **位置**：[server/src/app.ts:21-26](../server/src/app.ts)（已有 nosniff/XFO/Referrer-Policy，缺 `Content-Security-Policy`）
- **说明**：前端无 XSS 逃生舱（P-10），实际注入面小；CSP 是纵深防御最后一环，也为将来引入 Markdown 渲染兜底。
- **修复建议**：先加 `script-src 'self'`（Vite 产物无内联脚本即可满足），观察后再收紧。

### L-3 ｜仓库卫生：同步残留文件

- **严重度**：Low
- **位置**：根目录 `.!47623!HANDOVER-*.md` 等 5 个文件、`XXACIZyv`（2.7KB 文件）；git status 显示为未跟踪
- **影响**：`git add .` 会把同步工具残留误提交进历史。
- **修复建议**：确认无用后删除；`.gitignore` 加 `.!*` 与 `XXACIZyv` 一类模式。

### L-4 ｜local-asr `trust_remote_code=True`

- **严重度**：Low（信息项）
- **位置**：[local-asr/server.py:134-139](../../local-asr/server.py)
- **说明**：FunASR 加载模型需要该开关，意味着模型仓库代码会被执行。当前模型已 vendor 到本地 `models/`（`ASR_MODEL_DIR` 固定），供应链可控；风险仅在将来改用远程模型名拉取时出现。保持「只从本地目录加载」即可，建议加注释固化该约束。

### I-1 ｜测试覆盖薄

`npm test` 仅挂 2 个测试文件（[package.json:39](../package.json)）：`explainSubtitle` 与 `vocabPlan`。auth / db 迁移 / 号池等关键路径依赖自检脚本（`check:auth` / `smoke`）。建议至少为 `auth/crypto.ts`、`auth/jwt.ts` 补单测（纯函数、易测、是安全核心）。

### I-2 ｜依赖健康

Express 4.19.2（在 CVE-2024-29041 修复版之上）、better-sqlite3 11、zod 3 均为健康版本线；无 CI 配置（未发现 `.github/workflows`），`npm audit` 无常态化执行点。注意 `kuromoji 0.1.2`、`pdf-parse 1.1.1` 为老包，仅处理本地/内置内容时风险可控，若未来解析用户上传 PDF 需重估。

### I-3 ｜信息暴露面控制良好（正面确认）

错误响应统一脱敏（`redactSecret` 正则覆盖 sk-/Bearer/URL token 形态）、生产不回栈、日志只记令牌指纹（[server/src/auth/jwt.ts:97-99](../server/src/auth/jwt.ts)）、Vite 构建关闭 sourcemap（[vite.config.ts:20](../vite.config.ts)）、FastAPI 关闭 docs/redoc（[local-asr/server.py:55](../../local-asr/server.py)）。无需改动，记录为基线。

---

## 5. 修复优先级建议

1. **先补授权边界**（H-1）：settings 写操作挂 `requireRole('admin')` —— 改动小、收益大，且不破坏单机游客模式（游客本就无角色，会按现有行为 401/403，需回归验证设置页在单机模式下仍可用，建议给 `admin` 角色在单机形态的映射留后门或在游客模式跳过校验并写明理由）。
2. **收紧 SSRF**（H-2）：baseUrl allowlist + 私网拒绝，先覆盖 `/settings/models` 与两个 test 端点。
3. **启动期联动检查**（M-1）：非回环监听强制或告警。
4. **对象归属**（M-2）+ **降级标记**（M-3）：多用户启用前必须完成。
5. 其余 L 级随迭代顺手处理；P-1~P-14 建议沉淀进 `AGENTS/PROJECT.md` 的「禁止改动区」与 `AGENTS/DECISIONS.md`（如 D-xxx：ALS 请求作用域、Key 池系统级共享、票据三段式），防止后续 AI 迭代无意破坏。

---

## 6. 评审方法与证据链

- 人工精读：app/config/env/auth/crypto/jwt/requestScope/middleware/settings/auth 路由/db/keyPool/secret/logger/localAsr/agentAudio/asr 路由/explainExport/oauthProviders/orchestrator/electron 三件套/api.ts/AuthCallback/.env.example/.gitignore/vite.config
- 全库模式扫描：SQL 插值（15 处命中逐一定性为安全）、`child_process`（3 处均数组参数）、文件读取路由（4 处均有 ID/路径防线）、XSS 逃生舱（0 命中）、fetch 外发点（7 处，5 处 baseUrl 来自配置 / 2 处来自请求体 → H-2）
- 参考基线：OWASP Express/React/Node 安全清单（security-best-practices skill 参考库）

*报告生成：Trae（日常编码协作位）· 2026-12-02*
