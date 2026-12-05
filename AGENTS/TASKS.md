# TASKS.md — 任务看板

> 唯一目的：让四个工具不撞车。**开工前必须在这里能查到自己的任务。**
> 每行一个任务，粒度控制在"一个人能在半天到两天内做完并验证"。

---

## 状态定义

| 状态 | 含义 | 谁改 |
|---|---|---|
| 待认领 | 已写清验收标准，等分配 | 豆包（拆任务时写入） |
| 进行中 | 已分配，正在做 | 认领者（开工时改） |
| 待验收 | 已交付并附证据 | 执行者（交付时改） |
| 已验收 | 通过验收，可合并 | 人（review 后改） |
| 阻塞 | 卡住了，写清卡在哪 | 执行者（立即改） |

**规则：一个任务同一时刻只能有一个「进行中」的负责人。** 需要两人协作，拆成两个任务并标明依赖。

---

## 看板

| ID | 任务 | 负责人（工具） | 状态 | 验收标准 | 产出位置 | 依赖 |
|---|---|---|---|---|---|---|
| T-001 | 订单导出 CSV 接口 | Trae | 进行中 | 单测覆盖空/超量/字段缺失；10 万行 < 5s | `feat/export` | — |
| T-002 | 导出逻辑跨模块抽公共层 | Qoder | 待认领 | 复用率 > 80%；现有测试全绿 | `feat/export-refactor` | T-001 |
| T-003 | 导出功能对外说明文档 | 豆包 | 待认领 | 含字段口径表 + 3 个调用示例 | `docs/export.md` | T-001 |
| T-004 | 导出结果批量归档到本地 | WorkBuddy | 待认领 | 按日期分目录，10 万文件 30 分钟内完成 | `deliverables/archive/` | T-001 |

<!-- 上面四行是示例，用完删掉。 -->
| R-001 | 整体代码评审（架构 + 安全）+ 报告落库 | Trae | 待验收 | 报告含架构描述、亮点、分级风险点（带 文件:行号 证据） | `docs/CODE-REVIEW-2026-12-02.md` | — |
| R-002 | 修复评审 H-1/H-2：settings 写门禁 + baseUrl 校验 | Trae | 已验收 | 多用户形态学生写 Key 403/管理员 200；私网 baseUrl 400；游客形态回归 200；typecheck/test/check:auth 全绿 | `feat/R-002-settings-guard` @ `309b1a1`（已合入 main 并推送） | R-001 |
| R-003 | 修复评审 M-1：AUTH_REQUIRED=auto 联动监听面 + 启动告警三态 | Trae | 已验收 | 对外监听 auto 时未登录 401；false 裸奔有 error 告警；回环游客习惯不变；三态 e2e 3/3 | `feat/R-003-m1-auth-auto` @ `4e9e67e`（已合入 main） | R-002 |
| R-004 | 修复评审 M-2（Agent 会话/录音归属 + 会话 TTL）与 M-3（无效令牌降级打标 + 业务写 401）；顺带修复 R-002 设置写门禁误拦业务路由的回归 | Trae | 已验收 | M-2 越权 404/本人 200、录音同验、TTL 滑动清理；M-3 坏令牌 GET 降级+X-Auth-Degraded、写 401 TOKEN_INVALID、refresh 不受影响、纯游客不受影响；e2e 10/10；typecheck/test(17)/check:auth(10) 全绿 | `feat/R-004-agent-ownership-auth-guard` @ `9447e53`（已合入 main 并推送） | R-003 |
| R-005 | 手绘 favicon（浏览器标签页图标） | Trae | 已验收 | web/public/favicon.svg 手绘 SVG（液态玻璃蓝 + 打开的书），index.html 注入 link；vite build 后线上 /favicon.svg 返回 200 image/svg+xml；浏览器渲染验收通过 | `feat/R-005-favicon` @ `cf2ee4c`（已合入 main 并推送） | — |
| R-006 | AI 工作台个性化 P1+P2：learning_events/user_profiles 落库 + 会话持久化 + 候选池/每日计划（按需幂等）+ 四类意图路由 + AgentStudio 入口卡 | Trae | 已验收 | ①做一次练习/评分/采纳能在 learning_events 查到事件，重启后未过期会话仍可 enqueue/run；②POST /agent/daily-plan 当日幂等（二次调用不重复生成）；③对话「练什么/来道题/为什么错/我学得怎样」四类意图各自走通；④Studio 显示入口卡或当日计划；⑤typecheck + 前端 build 通过。证据：typecheck 0 错 / test 17·17 / build 1.36s / 幂等与四类意图 curl 实测 / 会话重启恢复实测 / 浏览器双项 PASS | `feat/R-006-ai-workbench-p1p2` @ `7d1fac0`（已合入 main 并推送）；设计文档 `docs/AI-WORKBENCH-PERSONALIZATION-DESIGN.md` | R-004 |
| R-007 | AI 工作台个性化 P3：会话异步情景摘要 + 记忆蒸馏 job（确定性合并、90 天归档）+ 教学策略注入 + 计划完成率回流（影响次日配额）+ 设置页 AI 记忆面板 | Trae | 已验收 | ①会话结束产生 memory_episodes（LLM 失败回落模板摘要）；②蒸馏跑完后 user_profiles.semantic/teaching_style 有带 confidence 的条目，且合并规则可解释（同键同值→+0.1、冲突→重置 0.5）；③每日计划任务可勾选完成，近 7 日完成率进画像并影响次日配额；④设置页记忆面板可查语义/情景记忆并可删；⑤typecheck/test/build 全绿。证据：episode 摘要实测（模板兜底生效）/ 蒸馏实测（4 facts + 1 teaching，二轮置信度 0.5→0.6，冲突重置与 removeKeys 均触发过）/ 勾选幂等 + completion7=1 实测 / 删除端点实测 / 浏览器 5 项 PASS / test 17·17 | `feat/R-007-memory-distill` @ `2db9db0`（已合入 main 并推送）；设计文档同 R-006 §4/§5 | R-006 |
| R-008 | 教材来源长难句译文补齐：POST /ai/sentence-notes（LLM 逐句译文+tips，内容哈希永久缓存进 ai_gen_runs）+ 任务页长难句卡自动补译文与失败重试 | Trae | 已验收 | ①教材模式下打开长难句拆解，译文与提示自动出现（首次约数秒，二次秒开不耗 token）；②未配置模型时卡片显示可重试提示、不阻塞页面；③AI 生成模式的长难句不受影响；④typecheck/test/build 全绿；⑤curl 实测缓存命中（第二次 cached=true 且 0 token）。证据：首次 61.3s cached=false（hy3 线路，中途自动处理 max_tokens 截断）；第二次 7.5ms cached=true；浏览器实测 3 句译文全部渲染（缓存命中省 6077 tokens）；实际覆盖三种空译文来源（教材 null / LLM 漏译 / 内置库空串）；用户重启 4399 后浏览器复验 PASS | `feat/R-008-sentence-translation` @ `29a9077` | R-007 |
| R-009 | 智谱资源包入模型池：llm_packs 表 + CRUD + 余量估算（按 ai_gen_runs 实际消耗、同模型多包按到期先后分摊）+ 设置页资源包面板（余量/到期/剩余天数）+ 候选线路「快过期且有余量优先」调度 | Trae | 已验收 | ①设置页模型池显示 4 个智谱资源包（合计 19,224,340 tokens 与各自到期时间）；②真实生成后对应资源包余量估算下降；③快到期资源包覆盖的线路排在前；④typecheck/test/build 全绿；⑤浏览器实测资源包面板渲染。证据：迁移 022 应用；候选顺序实测变为「智谱新用户(glm-5.3-flash) → glm-5.3-flashx → 混元3 → …」；真实标注调用落 glm-5.3-flash（7.9s），新用户礼包 5,000,000→4,999,362（-638）；浏览器 4 项 PASS（余量数字/到期天数/紧迫标签）；typecheck 0 错 · test 17·17 · build 1.84s | `feat/R-009-llm-resource-packs` @ `8d549b9` | R-008 |
| R-010 | 资源包到期自动停线：显式包（非 '*'）全部过期/耗尽/停用的模型，其号池线路停止调度（不走平台钱包按量计费），恢复包后自动复活；线路列表/调度预览/汇总口径同步 | Trae | 待验收 | ①把某包到期改为过去时间后，其模型线路从 poolCandidates 消失、dispatch 预览显示「包过期停用」、poolSummary ready 数不含它；②改回未来时间自动恢复；③无显式包的模型（hy3 等）不受影响；④typecheck/test/build 全绿。证据：tsx 直测——两 glm-5.3-flash 包改 12-01 后候选剔除+dispatch excluded+ready 6/7，hy3 不受影响，恢复 12-05 后候选复得、ready 7/7；浏览器实测（过期态实景）3 项 PASS：线路「包已过期 · 停止调度」标签、资源包「已过期 · 该模型线路已停止调度」标签、混元3 无误标；附带修复 API 缺 Cache-Control: no-store 导致的浏览器陈旧缓存 | `feat/R-010-pack-expiry-stop` @ `c92c4da`（已合入 main @ `dbc4031`） | R-009 |
| R-011 | 模型池治理化架构设计：池收敛 lingua-ops（协同模式 B），SPEC + 双侧决策落文件（D-006 / lingua-ops D-005） | Trae | 已验收 | ①SPEC 覆盖架构图、API 契约、数据模型、ECharts 观测设计、TS→Go 算法移植清单、P0–P3 分期验收标准与风险降级；②两边 DECISIONS.md 均有条目且互相引用；③lingua-ops TASKS.md 已登记 P0 任务（待认领）；④后续分期以该 SPEC 为唯一契约 | `feat/R-011-pool-governance-design` @ `b3e4836`（已合入 main @ `4cfb98c`）；SPEC：`docs/POOL-GOVERNANCE-DESIGN.md` | R-010 |
| R-012 | 模型池治理化 P1：baodian 接入远端池（poolRemote 客户端 + llm.ts 远端优先轮换 + 用量/失败上报 + 失联 30s 回落本地池）+ 双跑对账脚本 | Trae | 已验收 | ①flag 开→生成走治理台下发的线路、治理台 usage.jsonl 落记录、资源包余量联动；②flag 关→行为与现状完全一致；③治理台失联最多 30s 回落本地池，生成不中断；④typecheck/test 全绿。证据：check:pool-remote 6/6（假治理台全流程：远端优先/换线/上报直传/缓存/失联回落）；check:pool 10/10（关态回归）；真实演练 dispatch 7 线（紧急包优先）+ hy3 22tok 落台账 ok=true；typecheck 0 错 · test 17·17；用户验收后 4399 已切流（POOL_REMOTE_ENABLED=true），并随治理台 0.2.1 的 dispatch 排序修复实现「优先走资源包」（balanced 首选 12-05 到期的 glm-5.3-flash 包） | `feat/P1-remote-pool` @ `793fbd2`（已合入 main @ `71216c6`）；SPEC §8 P1：`docs/POOL-GOVERNANCE-DESIGN.md` | R-011 |
| R-013 | 多平台池 P4：治理台 provider 注册表（统一 Key 加密落盘）+ 平台 tab + 全模态测通 + unit/modality 字段 + 火山方舟/百炼/腾讯位数据录入 | Trae | 已验收 | SPEC：`docs/POOL-MULTI-PROVIDER-DESIGN.md` §8 P4——①面板四个平台 tab（腾讯为预留空位）；②方舟/百炼按 §6 清单录入（LLM 2×50万/5×1M、向量 3×50万、图像 2×50张、TTS/ASR 字符·分钟·小时多单位，到期 2027-06-03/2027-02-04）；③统一 Key 加密落盘（v1: 密文、明文不进 git）；④llm 测通实测通、tts/asr 探针消耗≤声明代价、image/3d 默认不真调用；⑤go test 全绿，chat dispatch 行为与 P1 完全一致 | `feat/P4-multi-provider` @ `116dcfd`，**用户验收后合入 lingua-ops main @ `e47f2cb`**（连同 P0 调度排序修复；未 push 远端）。证据：面板 6 tab 浏览器 3 项 PASS；§6+tokenHub 录入 34 线路/32 包全成；统一 Key 密文落盘且重启保持（三平台 Key 均已由用户面板录入）；智谱/方舟/百炼 llm 测通实测 200；方舟语音探针按官方 openspeech 格式实测（结论：语音需独立专属 Key，见 SPEC §6 补充）；dispatch 语义与 P1 一致（非 llm 排除、非 token 观测不扣）；go test 全绿 | R-012 |
| R-014 | 多平台池 P5：baodian 语音接入（TTS/ASR 可选火山云端线路、走池扣 char/second 额度、unit 上报） | Trae | 待认领 | SPEC §7/§8 P5——①baodian 用火山 TTS 合成真实音频、ASR 转写真实录音；②面板观测到字符/秒数扣减（观测转自动扣）；③云端失败回落 edge-tts/local-asr | `feat/P5-voice-pool` | R-013 |
| R-015 | 多平台池 P6：languageTV 语音接入 + 文档收口 | Trae | 待认领 | SPEC §8 P6——TV 一次真实语音调用落账（project=languageTV）；README/文档更新多平台用法 | 待排 | R-014 |
| B-001 | 长难句译文预生成：遍历全部教材单元（多用户归属）用 materialSentences 同款切句 → 直调 annotateSentences 写 ai_gen_runs 永久缓存 | Trae | 待验收（362/362 可切句批次全部缓存；4 个无标点词表单元按设计不生成难句卡） | ①三语 366 批全覆盖（有句单元），重跑全程 cached=true、0 token；②抽查打开对应单元语法任务卡译文秒开；③汇总消耗 tokens 与失败清单 | `feat/B-001-sentence-notes-pregen` | R-008 |
| B-002 | EN 分级词取词池修复：95 个「缺 enhanced 但已有精讲四件套」的词被 pickEnEntries 过滤条件误排除，改为增强层或精讲词库任一覆盖即入池（0 token 代码修复） | Trae | 待验收 | ①typecheck/test 全绿；②跨 5 档位多 seed 取词 600 条 0 空卡；③取词样本含原被排除的精讲词（实测 43/95 入样）；④不生成重复内容、不烧 token | `feat/B-002-en-enhanced` | — |
| B-003 | 通用批跑器 runTasks：读 tasks JSONL（id/system/user/meta 行协议）→ 并发/限流调 chatJson → 结果 JSONL，断点续跑、失败记账 | Trae | 待验收 | ①中断重跑不重复消耗（跳过已有 ok 行）；②失败记账不中断；③实时输出 token 累计与当前线路；④与 importQuestions 行协议互通（冒烟实测） | `feat/B-003-run-tasks` | B-002 |
| B-004 | 知识点补题·英语：buildQuestionTasks --lang en → runTasks → importQuestions（三条硬规则照旧）；可补 vocab 1598 + grammar 200 + skill 5 = 1803 点 | Trae | 待验收（2026-12-05 09:44 完成：en 挂题 1765 ≥ 800；质量闸门 0 异常，证据见 HANDOFF） | ①en 挂题知识点 17 → ≥800；②抽 20 题人工过质量关；③练习页能取到新题 | `feat/B-004-en-questions` | B-003 |
| B-005 | 知识点补题·日/韩（预算主力 ~15M tokens）：同管线，ko 优先（挂题率 1.1%）；12-05 到期包耗尽自动停线，不足按 exam_weight 截断 | Trae | 待验收（2026-12-05 完成：ja 挂题 3163 ≥ 3000、ko 挂题 2403 ≥ 2000；失败行已补跑清零；证据见 HANDOFF） | ①ko 挂题 ≥2000、ja 挂题 ≥3000；②拒绝率 ≤30% 且不合格题全部记账 | 与 B-004 同一工作区 `feat/B-004-en-questions`（批跑产物合流） | B-004 |
| B-006 | 到期额度收尾：教材生词补释义（1,249 词）+ 内置精读语料库扩充（3 语种各 +8 篇） | Trae | 待验收（教材待补释义 0 词；精读语料 24 篇已接入回退池） | ①en 1,008 / ko 241 个缺释义词补齐中文释义+词性+读音；②三语内置精读 12 → 36 篇，typecheck 通过且回退池按天轮换；③产物与 token 消耗写入 HANDOFF | `feat/B-004-en-questions`（同工作区） | — |
| B-007 | 长难句切句修复：教材正文为「语法注释混排」或「无标点词表」时，不再把整段/注释当例句送翻译——ja 提取「例句：」后的真实例句；无标点超长文本按词表处理（不生成长难句卡） | Trae | 待验收 | ①ja u158 提取出「あいつが大学教授であるものか。」并可入缓存；②ko u15 不再产出 4,507 字伪句；③其它 364 批切句结果与修复前逐批哈希一致；④typecheck/test 全绿。证据：362/362 批缓存（本轮生成 5 批 · 4,080 tok）；哈希比对仅 5 个 ja 单注释单元变更 + 4 个 ko 词表单元移除；typecheck 0 错 · test 17/17 | `feat/B-004-en-questions` | B-001 |

---

## 任务写法要求

一个合格的任务行必须能被**第三方独立验证**。反例与正例：

| ❌ 不合格 | ✅ 合格 |
|---|---|
| 优化导出性能 | 10 万行导出耗时从 12s 降到 5s 以内，附压测报告 |
| 重构订单模块 | 拆出 `OrderExportService`，`order/` 下文件数从 23 降到 12，测试全绿 |
| 看看有没有 bug | 修复：空购物车下单会 500，附复现步骤 + 回归用例 |

**写不出验收标准，就说明任务还没想清楚，先回豆包补 SPEC。**

---

## 认领流程

1. 在读 `TASKS.md`，找到状态为「待认领」且依赖已满足的任务
2. 把自己的工具名填进「负责人」，状态改为「进行中」
3. 确认工作区隔离（分支 / worktree），见 `HANDOFF.md` 的隔离约定
4. 完成后状态改「待验收」，并在 `HANDOFF.md` 写一张交接卡
