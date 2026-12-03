# DECISIONS.md — 架构决策记录

> 唯一目的：**防止 AI 反复推翻已经定过的事。**
> 没有这份文件，Trae 今天换一个方案，Qoder 明天换另一个，一周后你有一堆互不兼容的代码。
>
> 新增决策时追加到末尾，不要改写历史条目。决策被推翻时，**新增一条并注明替代了哪条**。

---

## 模板

```
### D-00X 决策标题
- 日期：YYYY-MM-DD
- 状态：生效 / 已废弃（被 D-00Y 替代）/ 待定
- 背景：为什么需要做这个决定（1-2 句）
- 决策：具体选了什么
- 理由：为什么选它，而不是别的
- 代价：这个选择的缺点，已知的妥协
- 影响面：涉及哪些目录 / 模块
```

---

## 示例（可删）

### D-001 CSV 导出使用流式写入，不做全量内存拼接
- 日期：2026-12-02
- 状态：生效
- 背景：10 万行订单数据全量拼字符串会导致 Node 进程内存峰值超过 1.5G
- 决策：使用 `csv-writer` 的流式 API，边查边写，配合游标分页读库
- 理由：内存可控；断点续传更容易做；后续接对象存储直传时改动最小
- 代价：错误处理变复杂——流中途失败时已写出的部分数据需要清理
- 影响面：`src/order/export/`、`src/common/csv/`

### D-002 不引入新的 ORM，继续用现有查询构造器
- 日期：2026-12-02
- 状态：生效
- 背景：多次有 AI 建议迁移到 Prisma，理由是类型更安全
- 决策：维持现状，至少在完成导出功能重构之前不迁移
- 理由：迁移会牵动全部 40+ 数据访问点，当前迭代周期承接不了；收益（类型安全）可以用 zod 在边界层补
- 代价：手写 SQL 的类型错误要到运行时才暴露
- 影响面：全局

### D-003 设置写操作角色门禁与上游 baseUrl 校验（评审 H-1/H-2 修复）
- 日期：2026-12-02
- 状态：生效
- 背景：整体评审（`docs/CODE-REVIEW-2026-12-02.md`）发现：settings/Key 池写端点无角色控制（H-1），且 test/models 端点接受请求体任意 baseUrl 发起服务端请求（H-2，SSRF 面）
- 决策：信任边界统一锚定 `AUTH_REQUIRED`——
  1. `AUTH_REQUIRED=true` 时，settings 的 POST/PUT/PATCH/DELETE（`PUT /profile` 除外）要求 admin 角色，门禁挂在 router 级（fail-closed：将来新增写端点默认被拦）
  2. 用户提供的上游 baseUrl 统一过 `server/src/lib/upstreamUrl.ts`：始终仅 http/https 且拒绝 URL 内嵌凭据；强制登录形态额外拒绝环回/私网/链路本地/云元数据网段与 localhost 族主机名（zod 字段级 400）
  3. 单机游客形态（`AUTH_REQUIRED=false`，默认）保持本机直用习惯，不拦截私网地址（Ollama / 本地 ASR 等）
- 理由：Key 池是系统级共享资源（见 keyPool.ts 头注释）；本地 ASR 线路由服务端内部写入号池，不经路由校验，功能不受影响；单机形态强拦会破坏 README 承诺的本机体验
- 代价：多用户形态下局域网 LLM（如 `http://192.168.x.x` 的 Ollama）不能经界面添加，需走 `.env` 环境变量线路；存量已入库线路不做追溯校验；DNS 重绑定不在防护范围
- 影响面：`server/src/routes/settings.ts`、`server/src/lib/upstreamUrl.ts`（新增）

### D-004 对外监听与鉴权联动（评审 M-1 修复）
- 日期：2026-12-02
- 状态：生效
- 背景：评审 M-1——把 HOST 改成非回环（如 0.0.0.0 给手机看）但忘开 AUTH_REQUIRED 时，全部接口对局域网匿名开放（游客身份共享 local 数据 + 管理 Key 池）
- 决策：`AUTH_REQUIRED` 支持 `true / false / auto` 三态。`auto` 跟随监听面：绑定非回环地址时自动按 true 处理，回环时保持游客模式。显式 `false` + 对外监听时**不改运行行为**，但启动日志升级为 error 级可行动告警（写明暴露范围与两个修复选项）
- 理由：「手机也能看」是 `.env.example` 明确认可的场景，强制改行为会破坏它；auto 让「对外可访问」与「不裸奔」同时成立；告警兜底保留知情权
- 代价：多一种取值需文档化（已在 .env.example 注明）；显式 false 的裸奔风险仍取决于用户读告警
- 影响面：`server/src/config/env.ts`（schema + 解析归约）、`server/src/index.ts`（启动告警三态）、`.env.example`

### D-005 Agent 对象归属与无效令牌降级策略（评审 M-2/M-3 修复）
- 日期：2026-12-02
- 状态：生效
- 决策（M-2）：Agent 会话与录音按创建者归属。会话越权统一按「不存在」返回（404/yield error），不泄露存在性；录音在服务层 `readAgentAudioMeta` 统一守卫（转写/试听/删除全部入口覆盖）。历史录音无 userId 字段时视为 local 游客所有，免迁移。会话 Map 加滑动 TTL（2h 无活动清理，enqueue/run/getSession 刷新 lastActiveAt + 10min 定时扫描），修掉内存只增不减
- 决策（M-3）：无效/过期令牌仍降级游客放行（登录页可用性优先），但打三重标记：请求作用域 `invalidToken`、响应头 `X-Auth-Degraded`、业务写操作 401 `TOKEN_INVALID`（`rejectDegradedWrites` 挂在 authRouter 之后，login/refresh 不受影响）。前端 api.ts 收到 401 自动 refreshSilently + 重试，正常场景用户无感；GET 保持只读降级浏览
- 教训（R-002 回归）：业务路由是自前缀式挂载到 /api 根，router 级 `use` 守卫会看到所有路径的请求——settings 写门禁未按路径收窄，多用户形态误拦学生全部业务写操作（本次 M-2 验证时暴露，已修复：守卫先判 `req.path.startsWith('/settings')`）。**教训：自前缀路由器上加 router 级中间件必须先做路径判断；e2e 验收必须覆盖挂载点之后的其他路由族**
- 影响面：`agent/session/{types,orchestrator}.ts`、`agent/routes.ts`、`electron/main.ts`、`services/agentAudio.ts`、`auth/requestScope.ts`、`middleware/auth.ts`、`routes/index.ts`、`routes/settings.ts`

### D-006 模型池治理化：数据与调度收敛到 lingua-ops，接入采用协同模式（B）
- 日期：2026-12-03
- 状态：生效
- 背景：模型池（线路/Key 轮换/资源包）内嵌于本项目，languageTV 也要用；用户要求收敛到服务治理台（lingua-ops）统一维护，并增加 token 观测（ECharts）。跨语言（Go 治理台 / TS 应用）决定只能走服务边界
- 决策：①池的数据权威与调度算法移到 lingua-ops `internal/pool`（线路/资源包/项目注册 + dispatch/usage/failure API + ECharts 观测页）；②接入用**协同模式**：治理台发有序候选租约、收用量/失败上报，**调用热路径不经过治理台**（SSE/重试/能力匹配留在各项目 TS 内）；③网关代理保留为后续纯加法演进项；④本项目改造用 `POOL_REMOTE_URL` flag 灰度（默认关→双跑对账→默认开→本地池冻结为离线兜底，P3 摘除面板编辑实现单写者）；⑤资源包补 provider 维度（修通用包跨平台误停隐患）、usage 补 project/kind 维度（项目与用途两个观测轴）
- 理由：Go 重建调用环细节（SSE 透传、截断加预算重试、超时语义）风险高且治理台成单点；协同模式下治理台故障仅影响「换线」，应用回落本地缓存/本地池，正在跑的生成不受影响；统计上报点收敛在 `chatJson` 单一出口，失真可控
- 代价：统计靠上报（尽力而为 + 对账脚本兜底）；两项目都要接入改造（TV 为新接入）；Key 明文过本机回环响应体（治理台仅监听 127.0.0.1 + 项目 Bearer，信任边界与 D-003/D-004 一致）；TS→Go 算法移植需逐项对拍（调度排序/停线规则/余量分摊/冷却/能力画像）
- 影响面：SPEC 见 [docs/POOL-GOVERNANCE-DESIGN.md](../docs/POOL-GOVERNANCE-DESIGN.md)；分期 P0（lingua-ops 池模块+迁移）→ P1（本项目 poolRemote 接入+双跑）→ P2（默认切换+TV 接入）→ P3（摘除面板编辑）；`server/src/services/{keyPool,llmPacks,llm}.ts`、`routes/settings.ts`、`web/src/pages/Settings.tsx`

---

## 决策清单

> 用一句话索引，方便快速扫。

| ID | 决策 | 状态 |
|---|---|---|
| D-001 | CSV 导出使用流式写入 | 生效 |
| D-002 | 不引入新 ORM | 生效 |
| D-003 | 设置写操作 admin 门禁 + 上游 baseUrl 校验（边界锚定 AUTH_REQUIRED） | 生效 |
| D-004 | AUTH_REQUIRED=auto 跟随监听面，回环游客/对外强制登录 | 生效 |
| D-005 | Agent 会话/录音按创建者归属（越权一律 404）+ 无效令牌降级打标、业务写 401 | 生效 |
| D-006 | 模型池治理化：收敛 lingua-ops、协同模式接入、POOL_REMOTE_URL 灰度 | 生效 |
