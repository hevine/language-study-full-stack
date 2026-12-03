# AI 工作台个性化与 Agent 记忆系统设计

> 状态：设计提案（待评审）　作者：Trae　日期：2026-12-03
> 范围：waiyu-baodian【AI 工作台】（server/src/agent/*、web/src/pages/AgentStudio.tsx）
> 原则：不推翻现有 orchestrator / LearnerProfile，增量演进；**规则算数，LLM 说话**。

---

## 0. 现状与缺口

| 已有 | 位置 | 缺口 |
|---|---|---|
| 会话编排：内存 Map + 2h TTL，任务队列，sharedBag 跨任务传递 | `agent/session/orchestrator.ts` | 重启即丢，无跨会话记忆 |
| 学习者档案：LearnerProfile + JSONL 错因/规则/进度 | `agent/adapters/storage.ts:156-227` | 无调度（何时复习）、无聚合统计、无蒸馏 |
| 会话入口 / SSE 流式 / 场景清单 | `agent/routes.ts` | 无每日计划、无个性化注入 |
| 前端工作台：场景、历史、今日任务 | `web/src/pages/AgentStudio.tsx` | 今日任务为静态展示，无数据驱动 |

---

## 1. 总体架构：三层

```
数据层   learning_events（append-only 事件流）
            → 聚合视图（能力矩阵 / 学习曲线 / 错题调度状态）
            → 分层记忆库（工作/情景/语义/程序）
编排层   每日计划引擎（规则候选池 → 配额组装 → LLM 编排话术）
Agent层  orchestrator 启动时注入「画像 + 记忆 + 今日计划」上下文
```

核心原则：**统计、调度、选题全部由确定性规则完成；LLM 只负责解释、编排话术、生成变式题**。
LLM 不做算术，千人千面才可解释、可回归、可测试。

---

## 2. 用户模型（千人千面的地基）

### 2.1 显式偏好（设置页，用户可改）
`target_exam`（考研/雅思/JLPT/TOPIK…）、`languages`、`daily_minutes`、`style`（讲解语言/例句来源偏好）、`interests`（话题，如美剧/科技/体育）。

### 2.2 隐式画像（行为推断，带置信度）
存 `user_profiles` 表（SQLite，JSON 字段），由学习事件聚合而来：

```
ability_matrix:  { "长难句": {acc: 0.52, n: 34}, "听力数字": {acc: 0.81, n: 22}, ... }   // 正确率用 EMA，近处权重高
level_estimate:  { cefr: "B1+", confidence: 0.7, basis: "近30日正确率+题目难度分布" }
pace:            { avg_per_item_sec, 活跃时段 histogram }
difficulty_comfort: 0.62   // 当前难度舒适区，决定出题难度带
```

### 2.3 数据落点（新增 2 张核心表）
- `learning_events`：append-only。`{id, user_id, ts, type: practice.submitted|mistake.made|item.reviewed|session.completed, payload JSON}` —— 一切统计的原始事实，永不改写
- `user_profiles`：每用户一行，聚合结果，可随时由事件流重建（幂等）

---

## 3. 每日计划：按需触发

触发：**不自动生成**，用户主动发起。两个入口：
1. 工作台「生成今日计划」按钮 → `POST /agent/daily-plan`：当日已生成则原样返回（不重复生成、不重复消耗 LLM）；未生成则走流水线并固化
2. 对话中主动问（"我今天练什么？"）→ 意图路由命中 `plan.request`，agent 调用同一引擎生成并回述

未生成时工作台只渲染一张入口卡（"为今天的 15 分钟定制一个计划"），不预填任何内容——计划永远是用户要来的，不是系统塞的。

### 3.1 候选池（规则引擎，独立 service，两处复用）
> 候选池做成独立模块（输入：用户画像 + 错题状态；输出：带理由的结构化候选）。每日计划与 §3.5 的对话工具共用同一份实现，保证"问出来的"和"计划里的"选题逻辑一致。
| 来源 | 规则 |
|---|---|
| 到期错题 | FSRS 调度：`next_review <= today` 的错题按优先级取前 N |
| 薄弱项 | 能力矩阵中 `acc < 0.65 且 n >= 5` 的知识点，按 acc 升序取 Top-3 |
| 曲线推进 | 近 7 日某领域 acc > 0.85 → 难度上调一档；acc < 0.5 → 下调并加巩固量 |
| 新知推进 | 对照目标考试大纲，取未覆盖的下一批知识点（每周期 1-2 个） |

### 3.2 配额组装
按 `daily_minutes` 切配额，例：15min = 错题×3 + 薄弱项微练×1 + 新知×1。难度带取 `difficulty_comfort ± 0.1`。

### 3.3 LLM 编排（只说话不决策）
把结构化候选（含每项的"为什么选它"：`到期错题·错因=词汇辨析`、`薄弱项·acc=0.52`）交给 LLM，产出：今日目标一句话、任务顺序与衔接语、每个任务的引导问题、鼓励语。输出落 `daily_plans` 表（`user_id+date` 唯一）。

### 3.4 闭环
完成任务 → 写 `learning_events` → 次日画像重算 → 明天的候选池更准。计划完成率本身也进画像（用户是「计划完成型」还是「随缘型」，影响次日配额松紧）。

### 3.5 用户主动提问入口（对话式，一级能力）

复用现有 `enqueue` / `run` SSE 通道（`agent/routes.ts:68-113`），orchestrator 意图路由（已有 `routeMulti` 基础）扩展四类：

| 意图 | 例句 | Agent 动作 |
|---|---|---|
| `plan.request` | "我今天该练什么？" | 调计划引擎（当日无则生成），回述计划并附"为什么是这些" |
| `practice.request` | "来几道听力数字题" / "练一下虚拟语气" | 调候选池出**即兴微任务**（不占用、不落当日计划），做完照常回流事件 |
| `explain.request` | "这道题为什么错？" / "讲讲长难句拆解" | 带记忆上下文作答：定位相关错题与历史 episode，讲完写情景记忆 |
| `progress.request` | "我最近学得怎么样？" | 读画像/曲线/错题趋势，给出可解释的回答（数据来自聚合视图，非 LLM 编造） |

意图分类：规则关键词先行（便宜、可控），模糊时交 LLM 小分类；四类之外回落自由对话（仍带记忆注入）。

**与铁律一致**：四类动作的数据全部来自规则引擎与聚合视图，LLM 只负责理解问题、组织讲解与话术。主动提问和每日计划共用同一套候选池与画像，用户体验上是"同一个老师"：你问它答，你要它给，它不再自作主张。

---

## 4. 错题集：从「记录」到「调度」

- 错题表每题带 FSRS 状态：`{stability, difficulty, reps, lapses, next_review, last_delta}`
- 复习形态两种：**原题重做**（校准记忆）与**变式题**（LLM 依据同知识点生成，`source=variation`，防止背答案）
- 升降级：连续 3 次正确 → stability 增、间隔拉长；再错 → lapses+1、间隔重置、错误类型入画像
- 透出位置：今日计划最高优先级；工作台侧栏「到期错题 N」常驻入口

---

## 5. Agent 记忆：四层架构

| 层 | 装什么 | 存储 | 写入时机 | 读取时机 |
|---|---|---|---|---|
| 工作记忆 | 当前会话消息 + sharedBag | 内存（现状）→ 会话结束落 SQLite | 实时 | 会话内 |
| 情景记忆 episodic | 会话摘要卡：做了什么/错什么/情绪兴趣信号 | `memory_episodes` 表（user_id, ts, summary, topics[], session_id） | 会话结束时**异步** LLM 摘要（不阻塞响应） | 每日蒸馏；同话题检索 |
| 语义记忆 semantic | 稳定事实：级别/弱项/目标/兴趣推断 | `user_profiles`（带 confidence） | 蒸馏 job 从近期 episodes 合并 | **每次 agent 启动** |
| 程序记忆 procedural | 教学策略：「对该用户先提示后答案有效」「中文讲解+英文例句」 | profile.teaching_style | 蒸馏时依据效果证据更新 | system prompt 注入 |

### 5.1 蒸馏 job（记忆的「睡眠整理」）
触发：每日首次会话前，或累计 N 个新 episode。
流程：LLM 读近 7 天 episode 摘要 + 旧 profile → 输出 profile 增量 patch → **合并规则**（确定性代码执行）：
- 新证据与旧结论一致 → confidence 上调
- 冲突 → 以新替旧，confidence 重置为 0.5（不许 LLM 直接改写 profile）
- 90 天未命中的 episode 归档（遗忘机制）

### 5.2 启动注入（记忆如何进入 prompt）
```
system prompt
+ 画像摘要（级别/弱项Top3/目标/教学策略，预算 ≤500 token，由模板渲染而非塞原始 JSON）
+ 最近 3 条 episode 摘要
+ 今日计划上下文（进行到哪、今日目标）
```
检索策略：**先结构化后向量**。单机 SQLite、单用户数据量小，按 时间 + 知识点标签 过滤足够；待 episode 上万再引入 sqlite-vec（表结构预留 embedding 列即可，不提前建向量服务）。

### 5.3 记忆的透明与可控（信任基础）
设置页新增「AI 记忆」面板：列出语义记忆条目（可删单条）、情景记忆时间线（可清空）。用户看得见、删得掉，个性化才敢用。

---

## 6. 落地路线（每步独立可验收）

| 阶段 | 内容 | 验收 |
|---|---|---|
| P1 地基 | learning_events / user_profiles / 错题 FSRS 三张表 + 写入埋点；会话落库；agent 启动注入现有 LearnerProfile | 做一次练习能查到事件；重启会话不丢 |
| P2 每日计划 + 主动提问 | 候选池 service 化 + 配额 + `POST /agent/daily-plan`（按需）+ AgentStudio 入口卡 + 意图路由四类（plan/practice/explain/progress） | 按钮生成计划当日幂等；对话问"练什么/来道题/为什么错/我学得怎样"四类意图各自走通 |
| P3 记忆蒸馏 | 会话结束异步摘要 + 蒸馏 job + profile 合并 + 教学策略注入 | 连续使用 3 天，画像变化可解释；记忆面板可查可删 |

风险与对策：LLM 摘要质量不稳 → 摘要只进「情景层」，进「语义层」必须过确定性合并规则；事件埋点漏报 → 所有统计可由原始题库作答记录重建。
