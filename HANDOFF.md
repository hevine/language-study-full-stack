# HANDOFF.md — 交接卡

> 每个「待验收」任务在这里留一张卡：做了什么、怎么验证、下一步给谁。
> 最新的在最上面。

---

## R-008 · 长难句译文自动标注（2026-12-03 · Trae）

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
