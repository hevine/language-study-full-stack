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

### [R-017] 池追加硅基流动（语音优先：SenseVoice/CosyVoice2/bge-m3）
- 状态：**已交付（待验收）**
- 上游：Trae → 下游：人（验收）
- 分支 / 工作区：纯数据录入（无代码改动，线上 r8 不变）
- 内容：provider 硅基流动（openai 兼容）+ 3 线路（SenseVoiceSmall=asr·免费 prio600 / CosyVoice2-0.5B=tts·赠金折算 prio610 / bge-m3=embedding·免费 prio620）+ 3 包；新用户赠金 ¥16（官方 2026 口径），CosyVoice2 折算包 ≤32万字符为上限口径
- 证据：API 录入 1+3+3 全成；dispatch 实测硅基 3 线隔离（缺 Key）；既有 17 候选不变
- **测通实测（12-04，用户贴 Key sk-••••cowf 后）**：SenseVoice 转写 200/1.3s ✅、CosyVoice2 合成 200/245ms ✅（音色修正后，lingua-ops main @ `下方合并提交`）、bge-m3 向量 200/125ms ✅；ASR 曾一次 12s 超时为瞬时抖动，重试 201ms
- 备注：①Key 用户自填（面板硅基流动 tab）；②免费档占位日期（2027-12-31/2027-03-04）仅为展示与停线兜底，官方无固定到期；③讯飞 Key 用户已粘贴（星辰 7 条 llm 已进调度，候选 17）；④fish-speech/IndexTTS/免费 LLM 未录，需要时面板补

### [R-016] 池追加讯飞星辰（新用户 1B token + 8 个限时免费模型；modality 新增 reranker）
- 状态：**已验收（用户确认，已合入 lingua-ops main @ `ed07132`；origin/main 待推送同步）**
- 上游：Trae → 下游：无
- 分支 / 工作区：lingua-ops `feat/R-016-xfyun-xinghuo` @ `3ad3766` 已合并（基于 main e47f2cb）；线上已跑 `bin/lingua-ops-0.2.2-r7`（8787）
- 内容：①provider 讯飞星辰（openai 兼容，spark-api-open.xf-yun.com/v1，Key/APIPassword 待用户面板粘贴）；②9 线路（priority 500-580：spark-x2.6、X2.6-4B/1.7B、X2.5-4B、PaddleOCR-VL-1.6、DeepSeek-OCR、HunyuanOCR=llm；Qwen3-Embedding-8B=embedding；Qwen3-Reranker-8B=**新模态 reranker**）+ 9 包（新用户 1B token 到期 2027-01-04 不开通后付费；8 个限时免费包占位 999.9万 token 到期 2026-12-31）；③modality=reranker：校验/探针（零额度 Key 校验）/面板徽标，永不进 chat dispatch
- 证据：go vet+test 全绿；前端重构建（index-B_8MZFJt.js）；API 录入 9+9 全成；dispatch 实测星辰 9 线全部隔离（缺 Key）；既有平台行为不变
- 备注：
  1. **讯飞 Key（APIPassword）未录**——面板讯飞星辰 tab 统一 Key 入口粘贴后 llm/embedding 线路自动进调度；星辰 MaaS 托管模型（Qwen/Paddle 等）的实际推理 endpoint 若非 spark-api-open 域，需按线路编辑 baseUrl
  2. 限时免费包的 9,999,999 是**占位额度**（面板可见「免费期平台限速限量」备注），到期停线才是真约束
  3. 运行时观察（非本任务引入）：zhipu glm-5.3-flashx 因包耗尽/到期已被 R-010 自动停线（设计行为）；tokenHub Key 用户已粘贴，2 条 llm 已进调度
  4. **embedding-vision ep 进展**（12-04）：用户建了 ep-20261204112459-sbw72 并已配到线路；探针修正为 vision 走 /embeddings/multimodal（lingua-ops main @ `7d1174a`）；实测仍 400 "requested model doubao-embedding-vision-251215 not valid"——ep 已被解析但该模型版本账号下不可调用，待用户核验：控制台区域=华北北京、接入点状态=健康、开通管理里 Doubao-embedding-vision 已开通；**文本向量（embedding/-large）的 ep 无此坑，建好发来即通**

### [R-013] 多平台池 P4：治理台 provider 注册表 + 平台 tab + 全模态测通
- 状态：**已验收（用户确认，已合入 lingua-ops main @ `e47f2cb`，含 P0 调度排序修复；origin/main 已同步至 `e47f2cb`）**
- 上游：Trae → 下游：无（P5 语音接入接棒）
- 分支 / 工作区：`feat/P4-multi-provider` @ `116dcfd` 已合并；线上跑 `bin/lingua-ops-0.2.2-r6`（8787，与 main 树一致）
- 契约
  - 范围：SPEC `docs/POOL-MULTI-PROVIDER-DESIGN.md` §2/§3/§4/§5/§6 + §8 P4 验收
  - 边界：不改调度算法语义（chat dispatch 与 P1 一致）；非 token 包只观测不扣减；语音真接入是 P5/P6
  - 接口：`GET/POST /api/pool/providers`、`PATCH /api/pool/providers/{id}`、`PUT /api/pool/providers/{id}/key`（空串=清除）、`DELETE`（有引用 409）、`POST /api/pool/lines/{id}/test {generate?}`；usage 预留 `unit/amount`
  - 验收标准：SPEC §8 P4 五条（见 TASKS R-013）
- 交付物
  - 改动文件：lingua-ops `internal/pool/{pool,scheduler,usage,api,pool_test}.go`、新增 `internal/pool/probe.go`、`web/src/{api/types.ts,api/client.ts,pages/Pool.tsx}`、构建产物 `internal/webui/dist/*`（12 文件，+1711/−188）
  - 证据：go vet+test 全绿（新增 TestProviderKeyFallback/TestNonLLMLinesExcluded/TestNonTokenPackObservationOnly/TestProbesAgainstLocalServer 等）；v1→v2 自动迁移实测；智谱 llm 测通真实通过（200/907ms）；方舟全模态探针到达方舟并权威报 401；dispatch 实测 9 候选顺序与 P1 一致、非 llm 全排除、stoppedModels 空；重启后 providers/lines/packs/lastTest/密文全部保持（落盘 `v1:` 密文非明文）；浏览器 3 项 PASS（tab 过滤/模态 chip+测通按钮/观测中徽章+缺 Key 标记）
  - 数据：§6 已全量录入——方舟 13 线路+14 包（到期 2027-06-03）、百炼 10 线路+10 包（2027-02-04）；小时额度按 §2 契约折算为秒（20h=72000s）
- 备注（坑、待确认项）：
  1. **方舟 Key 已由用户轮换**（22:57 面板粘贴新 Key），llm 测通实测通过（200/1.7s）；百炼 Key 用户 22:59 录入，qwen3.8-max 测通通过（200/2.4s）——百炼 4 条 llm 线路现已进入 dispatch（priority 300+，垫底不抢流量）。
  2. **方舟语音（TTS/ASR）待语音专属 Key**：探针已按官方格式改走 openspeech 网关（`116dcfd`），实测方舟 API Key 在语音网关 401/403——语音体系 Key 与 ark Key 不互通，需 Agent Plan 专属 Key 或新版语音控制台签发；拿到后在 5 条语音线路用「线路级 Key 覆盖」粘贴。**方舟 embedding 另需 ep-xxx**（模型名直连 404，非大小写问题）。
  3. **腾讯 tokenHub 已录入**（SPEC §6 已更新）：deepseek-v4.1-flash-1017 / glm-5.3 各 100 万 token（llm, prio 400/410）+ hy-3d-3.6 / hy-3d-polygen-image-3.0 各 100 积分（3d, **unit=credit 新单位**，仅观测），到期 2027-12-03；Key 未录，线路全部「缺 Key」不进调度，粘贴 Key 后 llm 两条自动入池。
  4. **Modal 遮挡修复**（67bcd0c）：ui-kit Modal 不走 portal，放进 GlassPanel（backdrop-filter）会被兄弟面板盖住；适配层已统一 portal 到 body。**用户浏览器需 Cmd+Shift+R 强刷一次**（bundle 已换 index-wSBmgL5R.js）。
  5. 二进制迭代多份（bin/lingua-ops=0.2.1、-0.2.2、-0.2.2-r2/r3，**线上=-r4**），rm/mv 受本机删除保护拦不了清理，验收合并后手动删旧的。
  6. 「测通平台 Key」按钮按 SPEC 对该平台任一 llm 线路跑 chat 探针；image 真生成勾选框在 API 已支持（`generate:true`），面板本期未放（避免误烧额度）。


<!-- 以下是完整示例，可保留作为写法参考。 -->

---

### [R-012] 模型池治理化 P1：waiyu-baodian 接入远端池（协同模式双跑）
- 状态：已验收（用户验收；已合入 main @ `71216c6`；4399 已切流 POOL_REMOTE_ENABLED=true）
- 上游：SPEC（`docs/POOL-GOVERNANCE-DESIGN.md` §8 P1，R-011 定稿）→ 下游：Trae（已完成并上线）
- 分支 / 工作区：`feat/P1-remote-pool` @ `793fbd2`（基于 main @ `99bdf28`）

- **契约**
  - 范围：`POOL_REMOTE_URL/PROJECT/TOKEN/ENABLED` 四键入 env；新增 `services/poolRemote.ts`（dispatch 缓存 TTL≤30s、用量/失败 fire-and-forget 上报、失联熔断）；`llm.ts` 远端候选优先轮换 + 上报挂点；对账脚本
  - 边界：不改治理台；本地 keyPool 语义原样保留（失联兜底）；设置页不动（P3 摘除）；usage 的 `kind` 字段暂不填（SPEC 可选字段，P2 起随调用方接入）
  - 接口：dispatch/usage/failure 契约见 SPEC §4；失败分类以本地 `classifyLlmFailure` 为单一事实源（kind/cooldownMs 直传，治理台不二次判定）；usage ok=true 时治理台自动清冷却
  - 验收标准：SPEC §8 P1 四条（flag 开/关两态、失联 30s 回落、按天对账）
- **交付物**
  - 修改 6：`server/src/config/env.ts`、`server/src/services/keyPool.ts`（PoolCandidate.source 加 `'remote'`）、`server/src/services/llm.ts`、`package.json`（+check:pool-remote / reconcile:pool）、`.env.example`、`scripts/migratePoolToGovernance.ts`（顺带修复 R-006 遗留的 46 处严格模式类型错误，行为不变）
  - 新增 3：`server/src/services/poolRemote.ts`、`scripts/poolRemoteCheck.ts`、`scripts/reconcilePoolUsage.ts`
  - 证据：
    - `npm run check:pool-remote` 6/6：假治理台全流程——远端候选按治理台顺序；坏线失败自动换好线且本地库不被误记账；用量/失败上报到位（500 → transient/60s/status=500 直传）；TTL 内缓存零请求；缓存过期重新 dispatch；治理台失联 → 回落本地池且本地记账恢复
    - `npm run check:pool` 10/10（flag 关态回归，行为与接入前一致）；`npm test` 17/17；typecheck 0 错
    - 真实演练（治理台 8787 在线）：dispatch 返回 7 条候选（紧急包 glm-5.3-flash 优先）；interactive 画像首选混元3（思考型垫后、视觉线排除——治理台调度生效），22 token 落 `usage-2026-12-03.jsonl`（ok=true, latency 1401ms）
    - 对账冒烟：`npm run reconcile:pool -- --days 3` 两侧读取正常；当前差额=4399 常驻服务仍跑旧代码（flag 关），P2 默认开后收敛
- **备注（坑，接手必读）**
  1. 「失联 30s 内回落」的达成机制：治理台 dispatch ttlMs=60s，客户端把缓存新鲜度压到 30s（`poolRemote.ts` 的 `CACHE_TTL_CAP_MS`）；失联后最多 30s 撞到刷新失败 → 熔断 30s 期间直接走本地池，恢复后自动探测回来
  2. 混元线路（hy3/hy4）无资源包覆盖（通用包按平台语义归智谱），切流后混元调用走按量计费——要避免就在治理台面板给混元补包或调线路优先级（单写者在治理台）
  3. 4399 常驻服务还在跑旧代码；P1 验收通过后重启 4399 并把 `.env` 的 `POOL_REMOTE_ENABLED=true`（P2 才默认开）
  4. 演练透明的 22 token：hy3 不在包覆盖内，本次真实调用走了混元按量计费（约万分之几元）

---

### [R-007] AI 工作台个性化 P3（记忆蒸馏 + 计划完成率回流 + 记忆面板）
- 状态：已验收（已合入 main 并推送 @ `2db9db0`）
- 上游：用户（P1+P2 交付后追加 P3）→ 下游：Trae（已完成；个性化分期 P1/P2/P3 至此全部落地）
- 分支 / 工作区：`feat/R-007-memory-distill`（含 R-006 提交，两者已一并 ff 合入 main）

- **契约**
  - 情景层：会话收尾异步 LLM 摘要 → `memory_episodes`（先同步提取事实，LLM/落库全在后台，绝不阻塞 SSE；LLM 失败回落模板摘要，时间线不缺账）
  - 蒸馏 job：触发点 = 会话创建时 + 会话收尾（摘要落库之后）；每日至多一次（20h 冷却）+ 有新 episode 才跑；LLM 只提议，**确定性合并**裁决：
    - 同键「实质同一事实」（归一化 + 子串包含，≥4 字，防语义反转）→ confidence +0.1（cap 0.95）
    - 同键冲突 → 以新替旧、confidence 重置 0.5；`removeKeys` → 移除
    - 90 天未命中 episode 归档（archived=1，不物理删）
  - 注入（§5.2）：`profile.read` 从蒸馏结果填 `LearnerProfile.memory` → 三处 prompt 消费：diffReview / keigoRewrite / speaking 评分（builtin.ts），另有 explain 意图（证据含情景记忆）与每日计划话术（教学策略）
  - 完成率回流（§3.4）：`POST /agent/daily-plan/task-done` 勾选（幂等）→ `plan.task.done` 事件 + tasks JSON 写 `doneAt`；`planCompletion7`（按任务数加权）进 `user_profiles.level_estimate`；次日配额：<40% 收紧（分钟数×0.7、最多 3 项），≥85% 放宽（最多 6 项）
  - 记忆主权（§5.3）：`GET /agent/memory` + `DELETE /agent/memory/semantic?key=` + `DELETE /agent/memory/episodes?id=|all=1`；设置页新增「AI 记忆」tab（MemoryPanel）：语义/策略/情景三区，单条删、一键清空（物理删除）
  - 边界：记忆不参与审计/导出（未来需求）；蒸馏无独立 cron，挂靠会话生命周期（单机单人场景足够，多端并发另议）
- **交付物**
  - 新增 3：`server/src/db/migrations/021_memory_distill.sql`、`server/src/agent/memory/distill.ts`、`web/src/components/agent/MemoryPanel.tsx`
  - 修改 10：`memory/store.ts`（planCompletion7 进画像）、`memory/planner.ts`（配额松紧/记忆注入/勾选）、`session/orchestrator.ts`（摘要+蒸馏链）、`agent/routes.ts`（4 个新端点）、`agent/types.ts`（LearnerProfile.memory）、`tools/builtin.ts`（profile.read 注入 + 3 处 prompt）、`web/src/api.ts`、`web/src/agentTypes.ts`、`components/agent/ArtifactView.tsx`（计划勾选 UI）、`pages/Settings.tsx`（AI 记忆 tab）、外加 `styles.css`（面板样式）
  - 超预算说明：13 个代码文件 > 10，P3 横跨存储/蒸馏/注入/回流/面板五层，任务由用户显式下达
  - 证据：
    - typecheck 0 错；test 17/17；build 1.61s；迁移 021 应用
    - episode 摘要实测：LLM 失败时模板兜底文案正确入库（「练习 1 次、失败 0 次；产出：学习进度」）
    - 蒸馏实测两轮：首轮 4 facts + 1 teaching（confidence 0.5，basis 标注 episode 区间）；回拨 lastDistillAt 后二轮同键事实 **0.5→0.6**，冲突重置与 removeKeys 均触发过
    - 勾选实测：doneAt 写入、重复勾选不重复记事件、planCompletion7=1；删除端点实测：单条语义删除、清空情景（cleared=3）
    - 浏览器 5 项 PASS（强刷后）：AI 记忆 tab 三区块空态 + 「它是怎么运作的」说明卡
  - 工程要点（后来发现的坑，接手必读）：
    1. 模型偶发返回中文键名/对象形态 → schema 前置 `normalizeEpisodeVoice` / `normalizeDistillProposal` 归一化，归一不了才走兜底
    2. 「同键同值」字符串全等在 LLM 措辞漂移下永远判冲突 → 改为归一化+子串包含（≥4 字），包含判定天然防「不喜欢」反转
    3. 蒸馏必须在摘要落库**之后**触发（`summarizeSession().then(distill)`），否则看不到本轮 episode；进程内锁防并发蒸馏
    4. 测试数据已清理：semantic/teaching_style 置空、episodes 清空、测试勾选回滚、`plan.task.done` 事件删除（不影响用户真实画像）
- **备注**
  - 置信度上调依赖「连续多日产出实质相同的事实」，跨日实测只做了回拨时间戳模拟；90 天归档与配额松紧是次日/远期行为，代码路径已验未做真实时间跨度实测
  - 今日计划已在（R-006 生成），配额松紧要等明天首次生成才能观察

---

### [R-006] AI 工作台个性化 P1+P2（事件地基 + 每日计划 + 四类意图）
- 状态：已验收（已合入 main 并推送 @ `7d1fac0`）
- 上游：用户（方案定稿 `docs/AI-WORKBENCH-PERSONALIZATION-DESIGN.md`）→ 下游：Trae（已完成；P3 记忆蒸馏未开工）
- 分支 / 工作区：`feat/R-006-ai-workbench-p1p2`

- **契约**
  - 范围（P1）：
    1. 迁移 `020_agent_memory.sql`：`learning_events`（append-only 事实源）、`user_profiles`（聚合画像，可重建）、`daily_plans`（user+date 唯一）、`agent_sessions`（会话落库）
    2. 埋点：采纳 → `practice.submitted`/`mistake.made`；loop 评分 → `item.reviewed`（与 `loop_card_events` 同事务）；会话收尾 → `session.completed`；计划生成 → `plan.generated`
    3. 会话落库：内存 Map 双写 SQLite，重启后未过期（2h 滑动 TTL）会话从库恢复，enqueue/run 照常
  - 范围（P2）：
    1. 候选池独立化（`agent/memory/planner.ts`）：到期错题（loop_cards 调度态）/薄弱项（acc<0.65 且 n≥5，EMA 半衰期 14 天）/曲线降档/bootstrap，每日计划与对话练习共用
    2. `GET/POST /api/agent/daily-plan`：按需触发、当日幂等（二次调用 created=false 不重复消耗 LLM）；LLM 只编排话术，选题配额规则算；LLM 空应答老实标 source=rule
    3. 意图路由四类：plan/practice/explain/progress，规则关键词命中即走工作台通道，产出既有产物类型（plan-patch/quiz-set/reading-pack）；未命中回落原场景路由
    4. AgentStudio「今日计划」卡：未生成显示入口卡（生成按钮），已生成渲染计划（每项带「为什么是它」）
  - 边界：P3 记忆蒸馏未做；新知推进候选未做（缺大纲覆盖度数据）；未上 LLM 小分类（关键词未命中即回落）
- **工程决策**（与设计文档的两处偏差，均为增量演进取向）
  1. 错题 FSRS 不建重复表：`loop_cards` 已带 ease/interval/reps/lapses/due_date 与 mastered 升降级，候选池直接读它
  2. 意图检测放内核 `runAgent` 场景路由之前：`/agent/run` 与会话 enqueue 两条通道自动同时生效（设计文档原定在 orchestrator 路由）
- **交付物**
  - 改动文件（10 个 + 迁移）：`server/src/db/migrations/020_agent_memory.sql`（新增）、`server/src/agent/memory/store.ts`（新增）、`server/src/agent/memory/planner.ts`（新增）、`server/src/agent/core/index.ts`、`server/src/agent/session/orchestrator.ts`、`server/src/agent/routes.ts`、`server/src/loop/store.ts`、`web/src/api.ts`、`web/src/agentTypes.ts`、`web/src/components/agent/ArtifactView.tsx`、`web/src/pages/AgentStudio.tsx`
  - 证据：
    - `npm run typecheck` 0 错误；`npm test` 17/17；`npm run build` 成功（1.36s）
    - 迁移 020 已应用（schema_migrations 可查），四张新表存在
    - POST /agent/daily-plan 首次 created=true，二次 created=false 同 id（幂等）
    - 四类意图经 /agent/run/sync 全部走通：plan→plan-patch、practice→quiz-set、progress→reading-pack（空数据诚实回答）、explain→reading-pack（LLM 明说「这块我还没有你的记录」）
    - 会话重启恢复：重启 waiyu-api 后对落库 session 执行 run 正常完成，任务状态回写，`session.completed` 事件可查
    - 浏览器验收 PASS：`#/studio` 今日计划卡完整渲染；composer 输入「我最近学得怎么样？」→ 执行完成，产物「学习进度」简报正常显示（Lingua CI 4/5，G1 结构通过）
- **备注**
  - 即兴微任务（quiz-set）P2 是「任务清单 + 引导问题」形态；作答回流走既有学习闭环复习页评分（评分即 `item.reviewed` 事件）
  - `item.reviewed` 埋点与评分同事务，代码路径已验（typecheck + 同写法事件已验证）；当日无到期卡未做真实评分回归
  - 计划完成率进画像、记忆面板（§5.3）留 P3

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
