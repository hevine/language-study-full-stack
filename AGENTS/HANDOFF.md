# HANDOFF.md — 交接记录

> 唯一目的：让工具之间不靠"口头转述"交接。**上游交契约，下游交证据。**
> 每完成一次跨工具交付，就在本文件追加一张交接卡。倒序排列，最新的在最上面。

---

## 交接卡模板

复制下面这段，填完贴到本文件顶部。

```
### [任务 ID] 一句话标题
- 状态：待接手 / 进行中 / 已交付 / 已验收
- 上游：工具名 → 下游：工具名
- 分支 / 工作区：
- 契约
  - 范围：必须做什么（3 条以内）
  - 边界：明确不做什么
  - 接口 / 数据口径：
  - 验收标准：可执行、可验证的判据
- 交付物
  - 改动文件：
  - 证据：测试输出 / 截图 / 压测数据 / 日志
- 备注（坑、待确认项）：
```

---

## 隔离约定（写每次交接前先看）

防止两个 AI 同时改同一个工作区导致互相覆盖。

| 工具 | 工作区 | 分支命名 | 写权限 |
|---|---|---|---|
| Trae | 主仓库目录 | `feat/<任务ID>-<简述>` | `src/` `tests/` |
| Qoder | 独立 git worktree | `refactor/<任务ID>-<简述>` | `src/` `tests/` |
| 豆包 | 不占用仓库 | 不产生分支 | `docs/` `deliverables/` |
| WorkBuddy | 不占用仓库 | 不产生分支 | `deliverables/` `scripts/` |

**Qoder 开 worktree 的命令**（避免和 Trae 抢同一个目录）：

```bash
git worktree add ../proj-qoder -b refactor/T-002-export-layer
```

**硬约束**：同一个分支不允许两个工具同时 checkout。交接时必须先 `git status` 干净、提交完成，下游再拉。

---

## 交接卡

<!-- 以下是完整示例，可保留作为写法参考。 -->

---

### [R-005] 手绘 favicon（浏览器标签页图标）
- 状态：已交付（待验收）
- 上游：用户 → 下游：Trae（已完成）
- 分支 / 工作区：`feat/R-005-favicon`

- **契约**
  - 范围：
    1. 手绘 `web/public/favicon.svg`：液态玻璃调性（iOS 蓝 #0a6cff 渐变圆角方块）+ 打开的白书 + 页内精读线 + 顶部玻璃高光
    2. `web/index.html` 注入 `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`
  - 边界：不生成 .ico / PNG 位图（现代浏览器走 SVG；Safari 旧版标签页无图标，可后续补位图回退）；不改其余页面资产
  - 验收标准：vite build 后 `dist/web/favicon.svg` 存在；线上 `GET /favicon.svg` 200 image/svg+xml；浏览器渲染验收通过
- **交付物**
  - 改动文件：`web/public/favicon.svg`（新增）、`web/index.html`、`AGENTS/TASKS.md`、`AGENTS/HANDOFF.md`
  - 证据：`npm run build` 成功（2.23s）；`curl -I /favicon.svg` → 200 image/svg+xml（4399）；浏览器打开 SVG 渲染验收 PASS（蓝渐变 + 白书 + 页线 + 高光，无 XML 泄露）
- **备注**：favicon 经 `web/public/` → vite 拷贝 → `dist/web/` → express.static 生效，无需重启服务。

---

### [R-004] 修复评审 M-2（Agent 对象归属 + 会话 TTL）与 M-3（无效令牌降级打标 + 写保护）
- 状态：已交付（待验收，未提交）
- 上游：用户直派 → 下游：Trae
- 分支 / 工作区：`feat/R-004-agent-ownership-auth-guard`（提交 `9447e53`）→ 已快进合并回 `main` 并推送远端（与 R-003 `4e9e67e` 一同在 `origin/main`）
- **契约**
  - 范围：M-2——会话 enqueue/getSession/run/getTask 按 userId 归属（越权一律「不存在」，404/yield error），录音服务层归属守卫（历史无 userId 视为 local，免迁移），会话 Map 滑动 TTL 2h + 10min 扫描；M-3——无效令牌降级打标（作用域 invalidToken + X-Auth-Degraded 响应头），业务写操作 401 TOKEN_INVALID（rejectDegradedWrites 挂 authRouter 之后）
  - 边界：登录/刷新/登出路由不受写拦截影响；纯游客（从未有令牌）行为完全不变；TTL 只影响内存会话，不落盘数据无影响
  - 验收标准：见证据列
- **交付物**
  - 改动 9 文件：`agent/session/types.ts`（lastActiveAt）、`agent/session/orchestrator.ts`（requireOwned + TTL + NotFoundError）、`agent/routes.ts`（3 调用点）、`electron/main.ts`（3 调用点传 'local'）、`services/agentAudio.ts`（meta.userId + ownedBy 守卫）、`auth/requestScope.ts`（invalidToken 标记）、`middleware/auth.ts`（打标 + rejectDegradedWrites）、`routes/index.ts`（挂载）、`routes/settings.ts`（回归修复）
  - 证据：e2e 10/10——M-3：坏令牌 GET 降级 200+X-Auth-Degraded、写 401 TOKEN_INVALID、/auth/refresh 不受影响、纯游客写 200；M-2：u2 读/写 u1 会话 404、本人 200+taskIds、录音 u2 404/u1 200、删除 u2 false/u1 true。回归：typecheck / npm test 17 / check:auth 10 全绿
- **备注**：⚠ 验证中发现并修复 R-002 引入的回归——settingsRouter 的 router 级写门禁未按路径收窄，自前缀挂载到 /api 根后把多用户形态学生的全部业务写请求误拦为 403（M-2 e2e 的 B 组 403 ROLE_REQUIRED 暴露）。已修复（守卫先判 `req.path.startsWith('/settings')`）。决策记录 D-005（含教训）。评审风险单 M-2/M-3 至此闭环，剩余 M-4（限流部署提示）与 L 级项。

---

### [R-003] 修复评审 M-1：对外监听与鉴权联动
- 状态：已交付（待验收，未提交）
- 上游：用户直派 → 下游：Trae
- 分支 / 工作区：`feat/R-003-m1-auth-auto`（提交 `4e9e67e`）→ 已快进合并回 `main`；**尚未推送远端**（用户本次未要求 push）
- **契约**
  - 范围：`AUTH_REQUIRED` 支持 true/false/auto；auto 跟随监听面（非回环→强制登录）；false+对外监听时启动 error 级可行动告警
  - 边界：不改显式 false 的运行行为（.env.example 认可「手机也能看」场景）；不动 D-003 边界
  - 验收标准：auto+0.0.0.0 时未登录 /api/settings 401；false+0.0.0.0 有告警；回环游客 200 且无告警；回归全绿
- **交付物**
  - 改动文件：`server/src/config/env.ts`（三态 schema + 归约逻辑，`'1'/'0'` 兼容）、`server/src/index.ts`（启动告警三态）、`.env.example`（文档化）
  - 证据：e2e 三场景 3/3——A) 0.0.0.0+auto：config.required=true、未登录 settings 401、日志含自动强制提示；B) 0.0.0.0+false：error 级告警含修复选项；C) 回环游客：200 且无告警。回归：typecheck / npm test 17 / check:auth 10 全绿
- **备注**：决策记录 DECISIONS.md D-004。业务侧统一读 `env.auth.required`（归约后布尔值），前端经 /auth/config 自动跟随，无需改动。

---

### [R-002] 修复评审 H-1（settings 写门禁）与 H-2（baseUrl SSRF）
- 状态：已交付（待验收）
- 上游：用户直派 → 下游：Trae
- 分支 / 工作区：`feat/R-002-settings-guard`（提交 `309b1a1`）→ 已快进合并回 `main` 并推送 `origin/main`（github.com/hevine/language-study-full-stack），远端同步至 `309b1a1`
- **契约**
  - 范围：多用户形态下 settings 写操作仅限 admin；用户提供的上游 baseUrl 统一安全校验
  - 边界：不改前端；不动单机游客形态（AUTH_REQUIRED=false）的既有习惯；决策记录见 DECISIONS.md D-003
  - 验收标准：学生写 Key 403 / 管理员 200；私网/环回 baseUrl 400 且字段级报错；游客形态读设置 200；typecheck + npm test + check:auth 全绿
- **交付物**
  - 改动文件：新增 `server/src/lib/upstreamUrl.ts`（baseUrl 安全校验 + zod schema）；修改 `server/src/routes/settings.ts`（router 级写门禁 fail-closed + 9 处 baseUrl schema 接入校验）
  - 证据：
    - 单测级：游客形态 6/6（本地 ASR/Ollama 地址放行）、强制登录形态 15/15（环回/元数据/私网/IPv6/十六进制归一化全拦）
    - 端到端（隔离 DATA_DIR + AUTH_REQUIRED=true）：6/6 —— ①学生加 Key 403 ROLE_REQUIRED ②管理员加 Key 200 ③管理员私网 baseUrl 400 ④models 指向本机 400 ⑤学生改昵称 200 ⑥游客形态回归 200
    - 回归：`tsc --noEmit` 通过、`npm test` 17/17、`npm run check:auth` 10/10
- **备注**：评审报告中 H-1/H-2 可视为已缓解；M-1（HOST 联动告警）仍开放。存量已入库线路不做追溯校验（见 D-003 代价栏）。

---

### [R-001] 整体代码评审（架构 + 安全最佳实践）
- 状态：已交付（待验收）
- 上游：用户直派 → 下游：Trae
- 分支 / 工作区：主仓库当前工作区（未提交改动经用户确认按现状评审；本任务只读代码 + 新增文档，未改任何现有代码）
- **契约**
  - 范围：整体 code review、架构设计描述、亮点与风险点（分级 + 文件:行号 证据），文档落入项目
  - 边界：不修代码；不读取/外泄 `.env` 真实值
  - 验收标准：报告覆盖 server/web/electron/local-asr/scripts；风险点按 High/Medium/Low 分级且每条有代码位置与影响说明
- **交付物**
  - 改动文件：新增 `docs/CODE-REVIEW-2026-12-02.md`；登记 `AGENTS/TASKS.md` R-001 行
  - 证据：报告中 14 项亮点（P-1~P-14）、13 项风险（H×2 / M×4 / L×4 / 信息×3）均附代码行号；SQL 插值 15 处、外发 fetch 7 处、文件服务 4 处逐一核查记录见报告第 6 节
- **备注**：Top 风险是 settings/Key 池管理端点无角色控制（H-1）与 baseUrl SSRF（H-2），单机默认形态不触发，多用户部署前必须先修；修复优先级见报告第 5 节。

---

### [T-001] 订单导出 CSV 接口
- 状态：已交付
- 上游：豆包 → 下游：Trae
- 分支 / 工作区：`feat/T-001-export`

- **契约**
  - 范围：
    1. 新增 `GET /api/orders/export`，支持 `status`、`from`、`to` 三个查询参数
    2. 流式输出 CSV，字段顺序固定为：订单号、下单时间、金额、状态、买家手机号（脱敏）
    3. 导出上限 10 万行，超过返回 400 并提示缩小时间范围
  - 边界：不改动 `src/billing/`；不新增第三方 CSV 库，用现有 `csv-writer`
  - 接口 / 数据口径：
    - 金额单位：分（整数），不带小数点
    - 时间为 ISO8601，时区 +08:00
    - 手机号脱敏规则：`138****1234`
  - 验收标准：
    - 单测覆盖：空结果、单行、10 万行、超限、字段含逗号与换行
    - 10 万行导出耗时 < 5s（附压测输出）
    - `npm test` 全绿

- **交付物**
  - 改动文件：`src/order/export.controller.ts`、`src/order/export.service.ts`、`tests/export.spec.ts`
  - 证据：`npm test` 输出 42 passed；压测脚本 `scripts/bench-export.ts` 结果 10 万行 3.8s

- **备注**：CSV 里的手机号脱敏放在了 service 层，下一阶段抽公共层时注意不要重复实现。

---

### [T-002] 导出逻辑跨模块抽公共层
- 状态：待接手
- 上游：豆包 → 下游：Qoder
- 分支 / 工作区：`refactor/T-002-export-layer`（独立 worktree）

- **契约**
  - 范围：
    1. 把 `export.service.ts` 里与业务无关的流式写 CSV 逻辑抽到 `src/common/csv/`
    2. 订单导出改为调用公共层，行为完全不变
  - 边界：不改接口签名、不改字段口径；不顺手改其他模块
  - 验收标准：
    - T-001 的测试一行不改仍然全绿（这是硬指标）
    - `src/common/csv/` 有独立单测
    - 订单模块代码行数下降

- **交付物**：（待填）

- **备注**：这是"行为不变"的重构，最容易出错的地方是偷偷改了字段顺序。
