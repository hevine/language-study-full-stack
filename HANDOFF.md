# HANDOFF.md — 交接卡

> 每个「待验收」任务在这里留一张卡：做了什么、怎么验证、下一步给谁。
> 最新的在最上面。

---

## R-009 · 模型资源包入池（2026-12-03 · Trae）

**需求**：把 4 个智谱资源包（合计 19,224,340 tokens）配进模型池，能看到余量与预计到期，并精妙消耗。

**实现**（`feat/R-009-llm-resource-packs` @ `8d549b9`，8 文件）
- 新表 `llm_packs`（迁移 022）+ [llmPacks.ts](server/src/services/llmPacks.ts)：资源包 = 模型范围（`*` 为全基础模型）+ 总额快照 + 到期；余量按 `ai_gen_runs` 快照后的真实消耗**「先到期先扣」**分摊估算，改总额即重置快照基点（对齐控制台）。
- [keyPool.ts](server/src/services/keyPool.ts) `poolCandidates`：14 天内到期且有余量的包，其覆盖线路**稳定排序提前**（先烧快作废的额度）；其余线路保持用户优先级。
- 设置页新增「资源包 · 余量与到期」面板：千分位余量 + 进度条 + 到期倒计时 + 校正余量/停用/删除。
- REST：`POST/PUT/DELETE /api/settings/packs`，列表随 `GET /settings` 的 `llm.packs` 返回。

**已录入的 4 个包**
| 包 | 模型范围 | 总额 | 到期 |
|---|---|---|---|
| 新用户礼包 | glm-5.3-flash | 5,000,000 | 2026-12-05 |
| 推理包 | glm-5.3-flashx | 477,184 | 2026-12-05 |
| 推荐包 | glm-5.3-flash | 12,974,546 | 2026-12-05 |
| 通用包 | 所有基础模型 | 772,610 | 2027-02-28（用户口述「预计明年 2 月」，可在面板校正） |

**验证证据**
- typecheck 0 错 / test 17·17 / build 1.84s
- 调度排序实测：候选顺序从「混元3 → 智谱新用户 → …」变为「智谱新用户(glm-5.3-flash) → glm-5.3-flashx → 混元3 → …」——快到期线路置顶
- 扣减链路实测：真实标注调用落在 glm-5.3-flash 线路（7.9s），新用户礼包余量 5,000,000 → 4,999,362（已消耗 638）
- 浏览器实测（4399 设置页）：4 项 PASS——面板标题、4 包余量数字、到期与剩余天数、三个「快到期 · 优先消耗」标签全部正确渲染

**注意**
- 4399 现跑的进程已含本功能（13:08 重启，迁移 022 已应用）。
- 余量是**预计值**：只统计本系统快照后的消耗，别的设备烧掉的看不到；以控制台为准，点「校正余量」把最新数字填进去即可重新对齐。
- 三个 12-05 到期的包共 ~18.4M tokens，两天内大概率用不完——调度只保证「优先」，不保证「烧完」；过期后包显示「已过期」，线路仍可用（走按量计费钱包）。
- 通用包到期日是估计值，等用户确认控制台后可在面板点校正。

---

## R-008 · 长难句译文自动标注（2026-12-03 · Trae · 已验收）

**问题**：任务页「长难句拆解」展开后没有译文。排查确认三个来源都会产出空译文——
1. 教材模式：[tasks.ts](server/src/services/tasks.ts) 里 `translation` 写死 `null`（教材导入本来就只有原文，没有译文字段，不是「本地库缺数据」）；
2. LLM 生成模式：模型偶发漏译，readingScript segments 的 `translation` 是空串（用户当前 ja 计划的「テレワーク」课文即此情况）；
3. 内置库回落：`localSegments` 生成的分段没有译文。

**方案**：不在三条路径上各打补丁，统一收敛到一次按需标注——
- 新增 `POST /api/ai/sentence-notes`（[sentenceNotes.ts](server/src/services/sentenceNotes.ts)）：前端把缺译文的句子原样发回，服务端一次 LLM 调用产出译文 + 2–3 条拆解提示；按「语种 + 句子内容哈希」写入 `ai_gen_runs`（kind=`sentence-notes`）做**永久缓存**，不进 `ai_bank_items`（这是阅读标注不是练习题，不污染题库）。
- 任务页长难句卡（[TaskPage.tsx](web/src/pages/TaskPage.tsx)）：详情就绪后检测缺译文的句子并自动标注，按句合并回列表；加载中有提示，失败显示原因 + 重试按钮，不阻塞卡片其他功能。
- 部分失败（模型只标出一部分）不落缓存，下次打开自动重试补齐；`retries=0` 防止上游已成功时重复烧 token。

**改动清单**（7 文件，`feat/R-008-sentence-translation` @ `29a9077`）
- 新增：`server/src/services/sentenceNotes.ts`
- 修改：`server/src/routes/ai.ts`（路由）、`server/src/services/tasks.ts`（教材分支 note 文案）、`web/src/api.ts`、`web/src/types.ts`、`web/src/pages/TaskPage.tsx`、`AGENTS/TASKS.md`

**验证证据**
- typecheck 0 错；test 17/17；build 1.88s
- curl 实测：首标 2 句 61.3s `cached=false`（hy3 线路，期间 max_tokens 截断由 chatJson 自动加预算重试）；同句复测 7.5ms `cached=true`
- 真实场景实测：当前 ja 计划 2026-11-22 长难句卡 3 句（LLM 漏译内容）标注入库后，浏览器打开该任务页，3 句译文全部渲染、无错误提示；服务端日志 `sentence notes cache hit, saved: 6077` tokens

**注意**
- 4399 端口用户自启的 dev server 跑的是旧代码（`npm start` 非 watch），**需要重启才能看到效果**；验证期间用的 4398 实例已停掉。
- 首次标注耗时取决于模型线路（智谱 air 约 60–90s）；之后同内容秒开。线路全挂时卡片显示失败原因 + 重试。
- 验收后合入 main，并在本文件把卡片标记结果。
