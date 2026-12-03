# 模型池治理化设计（POOL-GOVERNANCE-DESIGN）

> 状态：已评审定稿（接入模式 B 协同模式；实现由 Trae 分期）
> 日期：2026-12-03 · Trae
> 关联决策：waiyu-baodian D-006 / lingua-ops D-005
> 本文档是后续所有分期的 SPEC。实现与本文冲突时，先改本文再动代码。

---

## 1. 背景与目标

模型池（线路 + Key 轮换 + 资源包）目前内嵌在 waiyu-baodian（`server/src/services/keyPool.ts` / `llmPacks.ts`），languageTV（waiyu-dialogue-studio）也要用。目标：

1. 池的**数据与调度收敛到 lingua-ops（服务治理台）**，所有项目共用一个池，用户只维护一处；
2. token 消耗进入治理台面板，用 ECharts 做观测（趋势、余量水位、项目占比、成本视角）；
3. waiyu-baodian 与 languageTV 的**调用热路径不经过治理台**（B 协同模式）。

硬约束：

- lingua-ops 是 Go（零第三方依赖、单二进制、go:embed 前端），waiyu-baodian 是 TS——**共享库不可行，只能服务边界**；
- lingua-ops 现有数据落地风格是 JSON 文件（`releases.json` 原子替换、`events.jsonl` 追加、指标 jsonl），不是 SQL。

## 2. 方案取舍（为什么是 B）

| | A 网关代理 | **B 调度协同（选定）** |
|---|---|---|
| 治理台角色 | OpenAI 兼容反代，站在热路径 | 发线路租约 + 收用量/失败上报 |
| 项目接入 | 改 baseUrl 即可 | 各接一个薄客户端（baodian 改造中等，TV 新接入） |
| 调用环细节（SSE 透传、max_tokens 截断加预算重试、能力画像匹配、超时语义） | 要在 Go 里全部重建，风险高 | **保留在各项目 TS 内**（baodian 已踩平） |
| 统计完整性 | 天然完整 | 靠上报（本项目上报点集中：`chatJson` 单一出口，可控） |
| 治理台故障影响 | 全部 LLM 流量中断 | 应用回落本地缓存/本地池，**不影响在跑生成** |

选定 B。网关（A）保留为后续纯加法演进项：治理台某天加一个反代 endpoint 即可，与 B 不冲突。

## 3. 总体架构

```
lingua-ops（唯一维护处 · 数据权威）
├─ internal/pool
│   ├─ store.go        线路/资源包/项目注册：pool-state.json 原子替换（同 releases.json 模式）
│   ├─ usage.go        用量落地：usage.jsonl 追加 + 内存日聚合索引（同指标落地风格）
│   ├─ scheduler.go    调度算法：冷却过滤 → 停线规则 → 紧急包优先稳定排序 → profile 能力匹配
│   ├─ crypto.go       Key AES-GCM 加解密（主密钥来自治理台 env，与 TS 侧密钥独立）
│   └─ api.go          /api/pool/* 路由（dispatch / usage / failure / packs / lines）
├─ web 面板
│   ├─ 池管理页        线路 + 资源包 CRUD（唯一编辑入口）
│   └─ 观测页(ECharts) 用量趋势 / 资源包水位 / 项目占比 / 失败与冷却 / 成本视角
└─ data/pool/
    ├─ pool-state.json   线路 + 资源包 + 项目令牌（原子替换）
    └─ usage.jsonl       逐笔消耗（append-only，按天滚动）

waiyu-baodian
├─ services/poolRemote.ts   新增：远端池客户端（dispatch 缓存 + usage/failure 上报 + 失联回落）
├─ llm.ts                   resolveLlmConfig 按优先级取线：POOL_REMOTE_URL 开→远端；关/失联→本地 keyPool
└─ 设置页                   P2 后池编辑摘除（只读提示 + 跳转治理台）

languageTV
└─ 薄客户端（~100 行 TS）   同一套 dispatch/usage 协议（P2 前需先调研其 LLM 调用现状）
```

## 4. API 契约（治理台对外）

鉴权：项目 Bearer token（治理台「项目注册」签发，如 `waiyu-baodian` / `languageTV`）。传输安全依赖本机回环信任模型（治理台只监听 127.0.0.1，与现状一致）；key 明文只出现在回环响应体里。

### 4.1 GET /api/pool/dispatch?project=&profile=&exclude=keyId1,keyId2

返回**有序候选列表**（应用本地按序 failover，省往返）：

```jsonc
{
  "lines": [{
    "keyId": "…", "label": "智谱学习-1",
    "providerId": "zhipu", "baseUrl": "https://open.bigmodel.cn/api/paas/v4",
    "apiKey": "明文（回环+Bearer 前提下）", "model": "glm-4.5-air",
    "jsonMode": true, "timeoutMs": 90000
  }],
  "stoppedModels": ["glm-5.3-flash"],   // 资源包耗尽的模型，供应用侧展示
  "leaseId": "…", "ttlMs": 60000
}
```

`profile` 枚举对齐 waiyu-baodian lineCaps 的画像（如 `short / long-output / json`），治理台按同规则做能力匹配（TS → Go 算法移植，见 §7）。

### 4.2 POST /api/pool/usage

```jsonc
{ "project": "waiyu-baodian", "keyId": "…", "providerId": "zhipu", "model": "glm-4.5-air",
  "promptTokens": 320, "completionTokens": 580, "latencyMs": 7900, "ok": true,
  "kind": "read | listen | grammar | vocab | ai-enrich | sentence-notes | …" }
```

`kind` 是用途维度（可选字段）——「哪个功能烧 token」与「哪个项目烧 token」两个维度都要能看。

### 4.3 POST /api/pool/failure

```jsonc
{ "project": "waiyu-baodian", "keyId": "…", "model": "…", "reason": "429/timeout/upstream-5xx", "message": "…" }
```

治理台按现行冷却规则标记线路（对齐 TS `markLineFailure` 的指数退避语义），并落一条事件（复用 events.jsonl）。

### 4.4 面板 CRUD（治理台内部，admin）

`/api/pool/lines`、`/api/pool/packs`、`/api/pool/projects`（签发/吊销项目 token）、`/api/pool/stats?range=&groupBy=`（喂 ECharts）。

## 5. 数据模型

```jsonc
// pool-state.json
{
  "projects": [{ "id": "waiyu-baodian", "tokenCipher": "…", "createdAt": "…" }],
  "lines": [{ "id": "…", "label": "…", "providerId": "zhipu", "baseUrl": "…", "model": "…",
              "keyCipher": "…", "priority": 10, "enabled": true,
              "status": "ready|cooling", "cooldownUntil": null, "lastError": null }],
  "packs": [{ "id": "…", "label": "…", "providerId": "zhipu",   // 新增 provider 维度！
              "model": "glm-5.3-flash | *", "initialTokens": 5000000,
              "snapshotAt": "…", "expiresAt": "…", "enabled": true }]
}
// usage.jsonl 逐笔：{ ts, project, providerId, model, keyId, promptTokens, completionTokens, latencyMs, ok, kind }
```

资源包补 provider 维度，**顺手修掉通用包跨平台误停的隐患**（R-010 里 `'*'` 不参与停线只是权宜）。

余量估算沿用 R-009 算法（快照后真实消耗、先到期先扣分摊），TS → Go 移植。

## 6. ECharts 观测页设计

依赖 `echarts`（前端依赖，不违反 Go 零第三方原则）：

| 图 | 类型 | 回答的问题 |
|---|---|---|
| 用量趋势 | 堆叠面积/折线（按天，可切小时；按项目/按模型切换） | 每天烧多少？谁烧的？ |
| 资源包水位 | 横向条形 + 到期倒计时标注 + **日均外推「预计耗尽日」** | 哪个包快烧完/快过期？来不来得及用？ |
| 项目占比 | 环图（waiyu-baodian / languageTV / …） | 额度都花在哪个项目？ |
| 失败与冷却 | 时序散点 + 事件列表 | 哪条线路不稳？ |
| 成本视角 | 堆叠柱：包内消耗 vs 按量计费（显式包覆盖但已耗尽后的调用） | 真金白银花了多少？ |

「预计耗尽日」= 包剩余 ÷ 近 7 日日均消耗，与「预计余量」一样标注为估算值。

## 7. TS → Go 算法移植清单（必须行为对齐）

1. 调度排序：冷却/停线过滤 → **紧急包（14 天内到期且有余量）优先的稳定排序** → 用户优先级（R-009/R-010 语义）；
2. 停线规则：显式包全过期/耗尽 → 该模型线路不参与 dispatch；`'*'` 包只做展示与排序（R-010 语义）；
3. 余量分摊：快照后消耗、先到期先扣、改总额重置快照（R-009 语义）；
4. 冷却：失败退避与恢复（对齐 `keyPool.markLineFailure`）；
5. 能力匹配：profile → 模型能力（长输出/JSON/思考档）判定（对齐 `lineCaps.ts`），无法判定时放行并在响应带警告。

## 8. 分期计划与验收标准

> 每期 ≤10 文件、独立可验收、可独立回滚。

### P0 · 治理台池模块骨架 + 数据迁移（Go 侧为主）
- lingua-ops：`internal/pool`（store/crypto/scheduler/api）+ 面板池管理页（先线路+资源包 CRUD，观测页后置）
- 迁移脚本（Node，放 waiyu-baodian/scripts）：读 `.data/app.db` → 输出中间 JSON（**Key 解密→按治理台新密钥重加密**在脚本内存中完成，明文不落盘）→ 写入 `pool-state.json`
- 验收：治理台面板可见 7 条线路 + 4 个资源包，与 baodian 数据一致；dispatch 用 curl 实测返回正确排序（紧急包优先）；重启后状态保持

### P1 · waiyu-baodian 接入 + 双跑对账
- baodian：`poolRemote.ts` + `llm.ts` 优先级改造 + usage/failure 上报挂点（`POOL_REMOTE_URL` flag，默认关）
- 验收：flag 开→生成走治理台线路、治理台 usage.jsonl 出现记录、余量估算联动；flag 关→行为与现在完全一致；治理台失联 30s 内回落本地池（演练断网）；对账脚本：本地 ai_gen_runs 与远端 usage 按天一致

### P2 · 切换默认 + languageTV 接入
- flag 默认开；先调研 TV 的 LLM 调用现状（P2 前置任务），再接同一协议薄客户端
- 验收：TV 一次真实生成出现在治理台统计（project=languageTV）；baodian 断治理台仍可正常学习（回落路径）

### P3 · 收口单写者
- baodian 设置页池编辑摘除（只读 + 跳转治理台）；本地 keyPool 冻结为离线兜底
- 验收：baodian 内已无池写入口；README/文档更新「池在治理台维护」

### P4–P6 · 多平台池与语音接入（延伸）
- 平台 tab / 统一 Key / 全模态测通 / 多单位额度 / TTS·ASR 真接入，SPEC 见 `docs/POOL-MULTI-PROVIDER-DESIGN.md`

## 9. 风险与降级

| 风险 | 对策 |
|---|---|
| 治理台失联，项目拿不到线 | 应用侧缓存最近一次 dispatch 响应（内存，TTL 60s 内复用）；失联回落本地 keyPool（P2 后为冻结快照） |
| Key 明文过回环响应体 | 治理台只监听 127.0.0.1 + 项目 Bearer；文档明示信任边界（同 D-003/D-004 的回环语义） |
| 上报丢失 → 统计失真 | 上报点收敛在 `chatJson` 单一出口；失败上报尽力而为（fire-and-forget）；对账脚本兜底发现 |
| 双头维护（baodian 面板 + 治理台面板并存） | P2 起 baodian 面板只读，P3 摘除编辑——单写者收敛到治理台 |
| Go 侧算法移植行为漂移 | §7 清单逐项对齐 + 对拍用例（同一输入 TS/Go 输出一致）进 Quest 验收 |

## 10. 分工与分支

- 全部由 Trae 分期实现（用户已确认）；每期独立分支 `feat/P0-pool-governance`（lingua-ops 侧）/ `feat/P1-remote-pool`（baodian 侧）等
- waiyu-baodian 本期先落：本文档 + D-006 决策；lingua-ops 落 D-005 决策 + TASKS 登记
