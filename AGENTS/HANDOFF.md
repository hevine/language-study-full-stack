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

### [B-001 / B-004 / B-005 / B-006] 12-05 到期额度集中燃烧收尾（2026-12-05 09:44）
- 状态：**待验收**（批跑、入库、质量闸门全部完成）
- 分支：`feat/B-004-en-questions`（未推送）
- 结果
  - 题库 **7525 题**（ai_bank 7361：en 1780 / ja 3164 / ko 2417）
  - 挂题知识点（ai_bank）：**en 1765 / ja 3145 / ko 2402** —— B-004（en≥800）与 B-005（ja≥3000、ko≥2000）均达成
  - 质量闸门：选项数异常 0 / 答案越界 0 / 解析过短 0；同题干不同选项 49 组（内容哈希不同，属正常）
  - 教材生词：全教材「待补 0 词」；精读语料 24 篇已编译进 `library.gen.ts` 并接入回退池；长难句缓存 **364/366 批**，剩 ja u158 / ko u15 两批（多轮仍失败，线上首次打开会自动补）
- token 台账（12-05 当日，治理台 usage）：**6,711,633 tok / 8,174 次调用（成功 2,684）**
  - glm-5.3-flash 2.18M（到期包）· 讯飞 spark-x2.6 1.42M · deepseek-v4.1-flash 1.01M · 腾讯 hy4 1.14M · glm-5-3-flash-260828 0.47M · 百炼 qwen3.8-max 0.31M
- 事故与处置
  1) 01:10 治理台 8787 进程消失，runner 回落本地池并报「没有可用的模型线路」，ja 18 条失败；01:12 用现有 `bin/lingua-ops`（v0.2.2-r14）+ `.env` 重启恢复，18 条已补回（成功 18 / 失败 0）。
  2) 智谱 glm-5.3-flash 两条线被平台判定「免费额度已用尽（429）」，冷却到 12-06 00:00；账面余量 2,898,208 与平台实际不一致，后续按授权切腾讯/讯飞/百炼/deepseek 跑完。
  3) 09:33 治理台再次退出（后台命令 8h 上限），09:34 重启（PID 95624），ja 未中断。
- 未完成
  - ja 18 / en 21 / ko 88 条失败行（覆盖率已达标，可择机补）
  - 长难句译文 2 批（ja u158 / ko u15）：经查是内容切句边界——ja u158 单元正文是语法注释（释义+例句混排）而非独立例句；ko u15 单元正文是无标点词表，4,507 字被整段当成一句。多轮换线均无法对齐，线上首次打开同样会失败，需先修 `stripPromo`/切句规则，不宜强行缓存
  - 20 条线路处于冷却（多为当日额度用尽，次日自动恢复）
- 备注：长难句标注改为 `thinking: 'off'` + `maxTokens: 4000`，缓解「思考占满导致正文为空/截断」，typecheck 与 test 17/17 通过
- 操作提示：治理台是长驻服务，后台命令有约 8h 上限；长任务请用 nohup/setsid/supervisor 托管，避免中途退出。

### [B-004 / B-005 / B-006] 12-05 到期额度集中燃烧（2026-12-04 下午）
- 状态：**进行中（后台批跑，自动入库与追加波次）**
- 背景：智谱 12-05 23:59 到期额度合计 **1675.6 万**（新用户礼包剩 378 万 + 推荐包 1297 万）；flashx 推理包已耗尽并停线。
- 正在跑的四条产线（均为断点续跑，日志与产物落盘）：
  1. **英语补题（B-004）**：1803 条（grammar 200 / vocab 1598 / skill 5），`--max-tokens 6000`，结果 `scripts/batch/out/questions-result-en.jsonl`
  2. **日韩补题（B-005）**：ja 2100（grammar 185 + vocab 1915）、ko 1900（grammar 207 + vocab 1693），语法点优先，结果 `questions-result-ja/ko.jsonl`
  3. **教材生词补释义（B-006）**：en 1,008 + ko 241 个缺释义词，脚本 `scripts/batch/enrichMaterialWords.ts`（按教材归属 runAsUser，含韩语 usr_5f79…），日志 `/tmp/enrich-words.log`
  4. **长难句译文补齐（B-001）**：重跑 `pregenSentenceNotes.ts` 只补未入缓存批次，日志 `/tmp/sentence-notes-fill.log`
  5. **内置精读语料库（B-006）**：`scripts/batch/genLibraryArticles.ts` 三语各 +8 篇 → `server/src/content/library.gen.ts`，`services/content.ts` 已接入回退池；日志 `/tmp/library-gen.log`
- 关键操作与坑：
  - 旧 `/tmp/fillup-chain.sh` 会在 kill 后再次拉起 B-004，已连同子进程停止，避免双跑重复烧 token；
  - 首批 runner 默认 max_tokens 2000 导致「截断→加倍重试」，已统一改为 6000，单题省约 1–2k token；
  - 导入幂等：`importQuestions.ts` 按内容哈希去重；OLD ok:false 行会留痕但不影响入库。
- 自动收尾：`/tmp/finish-batches.sh` 在首批进程退出后自动 import 三语结果、按到期包余量追加 2–4 波补题（ja/ko 各 500/波），汇总写入 `/tmp/burn-summary.md`。
- 待验收：①三语题库与挂题数增量；②抽检 5% 题目质量（已发现少量早期截断解析，需清理后重生成）；③到期包余量归零或低于 60 万。

### [夜间故障复盘 + 补齐链 v2]（B-001/B-004 凌晨中断）
- **现象**：~01:00–03:02 CST 本机对外网络中断（7 条线路同时 `fetch failed`，最后错误 03:02:13 CST）。B-001 仍完成 244/366 批（197 批译文不全未入缓存，97 万 tok）；B-004 全量 1783 条在死网下秒败（ok:false 已记账，未产生模型调用费用）。
- **定责**：本机网络故障，非资源包耗尽（flash 两包仅消耗 ~72 万/1845 万）、非线路熔断（冷却仅 30s，探针实测已恢复）。故障期间调度落到远程池低优先级线路（glm-4.5-air 141K / glm-5-4 41K / hy3 70K / deepseek 40K），均为池内资源包覆盖线路，无按量溢出。
- **补齐链 v2**（后台执行中，日志 `/tmp/fillup.log`）：B-001 重跑 2 轮（已缓存秒回，只为 197 批付费 ≈80 万 tok）→ B-004 重跑 3 轮（断点续跑只补 1783 条 fail 行 ≈5M tok）→ 幂等入库（内容哈希去重，「库中已有 18 → 新增 0」已验证幂等）。
- **教训**：夜跑批任务前应先探测网络；runTasks 断点续跑 + 多轮重试是正确自愈姿势，但链脚本应加「首轮失败率过高则等待重探」护栏（本次靠多轮硬扛）。

### [B-004] 知识点补题·英语（build → runTasks → importQuestions 全管线）
- 状态：**进行中（接力链后台执行：等 B-001 结束 → 全量 1803 条 → 自动入库；冒烟 20 条已入库）**
- 上游：Trae → 下游：B-005（日/韩同管线，预算主力）
- 分支 / 工作区：`feat/B-004-en-questions`（基于 feat/B-003-run-tasks；未合 main）
- 契约
  - 范围：纯运营任务（无代码改动）——`scripts/batch/out/questions-tasks-en.jsonl`（1803 条：vocab 1598 + grammar 200 + skill 5）+ 结果 JSONL + 看板
  - 边界：题目质量由 importQuestions 三条硬规则把关（内容哈希去重 / source='llm' 可回滚 / 不合格丢弃记账）
  - 验收标准：见 TASKS.md B-004
- 交付物 / 证据（冒烟 20 条）
  - runTasks 20/20 ok（Σ55.9K tok，~2.8K tok/题）；importQuestions 拒收 2（答案越界 NaN、选项数 3）→ **入库 18 题，en 挂题知识点 17 → 35，en 题库 18 → 36**
  - 抽查质量：be 动词主谓一致 / 一般现在时三单 / 一般过去时——题干自然、干扰项像真实错法、解析双说明（正确项为什么对 + 最易误选项为什么错），难度 0.3–0.4
- 备注
  1. **token 修正**：实测 ~2.8K tok/题（原估 1K），全量 1803 题约 **5M tokens**；B-001 全量预计 ~2M；给 B-005（ja/ko ~1.8 万点）剩 ~11M——不够全覆盖，跑时按 exam_weight 从高到低截断（buildQuestionTasks 已按此排序）。
  2. 接力链日志：`/tmp/b004-full.log`（等 B-001 进程退出后自动开跑，concurrency 4；runTasks 断点续跑，中断重跑同一命令即可）。
  3. 入库幂等：结果文件重复 import 按内容哈希去重，不会双题。

### [B-003] 通用批跑器 runTasks（任务 JSONL → 池调度 → 结果 JSONL）
- 状态：**待验收**
- 上游：Trae → 下游：B-004/B-005 补题管线直接使用
- 分支 / 工作区：`feat/B-003-run-tasks`（基于 feat/B-002-en-enhanced；未合 main）
- 契约
  - 范围：`scripts/batch/runTasks.ts` 新增；行协议与 buildQuestionTasks/importQuestions 对齐——任务行 `{id, system, user, meta?, maxTokens?, temperature?}` → 结果行 `{id, ok, value?, meta?, error?}`
  - 边界：领域校验不在这层（import 脚本负责）；runner 只管调度/并发/续跑/记账/token 台账
  - 验收标准：见 TASKS.md B-003
- 使用
  ```
  npx tsx scripts/batch/runTasks.ts --tasks scripts/batch/out/questions-tasks-en.jsonl [--concurrency 3] [--limit N] [--max-tokens 2000] [--delay 0]
  ```
  结果默认写到把 `-tasks-` 换成 `-result-` 的同名文件；中断后重跑同一命令即续跑（已有 ok 行自动跳过，ok:false 行会重试）。
- 交付物 / 证据
  - typecheck 0 错；冒烟实测：3 任务并发跑完（Σ4741 tok，逐行打印 `智谱 GLM glm-5.3-flash · +N tok（Σ…）`）；重跑同一命令「已完成跳过 3 · 本次待跑 0」0 消耗
  - 协议互通：结果行 value 恰为 importQuestions 期望字段（stem/options/answerIdx/explanation/difficulty）；`importQuestions --dry` 解析 3 行全部通过格式校验（仅因冒烟假 pointId 按「知识点不存在」拒收，符合预期）
  - 失败路径：chatJson 保证「JSON 对象或抛错」（纯文本会被包成 `{response}`），ok:false 主要覆盖无线路/上游错误；无可用线路时整批中止并保留已写结果
- 备注：本批跑器与预生成脚本共用 chatJson 单出口，自动「快过期包优先 + 到期停线」。

### [B-001] 长难句译文预生成（教材全单元批量写永久缓存，烧 12-05 到期资源包）
- 状态：**进行中（全量批跑后台执行，预计 ~2h；脚本已交付）**
- 上游：Trae（用户需求：到期前把智谱包额度烧在刀刃上）→ 下游：无（跑完即收益）
- 分支 / 工作区：`feat/B-001-sentence-notes-pregen` @ `ea6ca8d`（未合 main，脚本交付；运行产物只进 .data/app.db，不进 git）
- 契约
  - 范围：`scripts/batch/pregenSentenceNotes.ts` 新增；遍历全部教材单元（多用户归属），每单元取最长 6 句直调 `annotateSentences`
  - 边界：不改任何线上代码/表结构；批次必须与线上逐字节一致
  - 验收标准：见 TASKS.md B-001
- 关键设计（接手者必读）
  1. **缓存一致性是生死线**：sentence-notes 的 cacheKey = `sentence-notes|<lang>|sha256(整批句子 join('\n'))`，线上批次 = `materialSentences(ctx, lang)`（materialContent.ts 每单元按长度降序取 6）。脚本直接 import 同一函数，**不要重写切句逻辑**，否则永不命中。
  2. **归属**：ko 教材属于登录用户 `usr_5f79798dc0964a9eac5d`，脚本用 `runAsUser(owner)` 列教材并写缓存（requestScope.ts 专为此提供）；无 scope 时回落 'local'。
  3. ja 有 52 个单元切不出句子（词表类 body），线上语法卡同样为空，跳过即正确——366 批是「有句单元」口径（en 104 / ja 243 / ko 19）。
  4. 「译文不全」的批次按线上语义**不写缓存**，重跑会重新消耗——第二轮只重试一次并输出清单；零星失败（如精编语法 u4 两次零命中）隔天重跑即可。
- 交付物 / 证据
  - typecheck 0 错；冒烟：`--lang ja --limit 1` 生成落库（4178 tok / 57s），重跑秒回缓存；`精编语法` 抽样 6 批 5 成功 1 持续失败（非系统性）
  - 进度看 `ai_gen_runs WHERE kind='sentence-notes'`（日志文件有 4KB 块缓冲延迟，以 DB 为准）；汇总自动输出 token 差值
- 备注：调度自动「快过期包优先」（R-009/R-010），烧的是 glm-5.3-flash 两包；到期自动停线兜底。

### [B-002] 英语取词池修复：精讲覆盖的 95 个分级词不再被排除（0 token 方案）
- 状态：**待验收**
- 上游：Trae → 下游：无
- 分支 / 工作区：`feat/B-002-en-enhanced` @ `f790eba`（未合 main）
- 契约
  - 范围：`server/src/content/lexicon.ts` pickEnEntries 过滤放宽 + 注释更新；TASKS.md 登记 B-001~B-005
  - 边界：不生成重复内容——原计划「LLM 补 95 词」经查证不必要，改为代码修复
  - 验收标准：见 TASKS.md B-002
- 关键结论（接手者必读）：分级词 1603 中非 enhanced 95 个，**全部**已有 toeflLexicon 精讲四件套（`exportToeflPending.ts` 口径 pending=0）；真正缺口是 pickEnEntries 只认 enhanced 层。若未来往分级表加新词且无精讲，再用 `exportToeflPending.ts` 导清单补（生成脚本思路见本卡历史，未保留死代码）。
- 交付物 / 证据
  - typecheck 0 错 · `npm test` 全绿 · 5 档位 × 10 seed 取词 657 词 **0 空卡** · 样本含 43/95 原被排除词（池按构造已含全部 95）
- 备注： 词库缺口盘点结论——**日语 JLPT 例句 10010/10010、韩语分级 7826/7826 均已齐**，勿再跑词库补全类任务。

### [R-013] 多平台池 P4：治理台 provider 注册表 + 平台 tab + 全模态测通
- 状态：**已验收（用户确认，已合入 lingua-ops main @ `e47f2cb`，含 P0 调度排序修复；未 push 远端）**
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
