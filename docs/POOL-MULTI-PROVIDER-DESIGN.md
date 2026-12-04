# 多平台模型池与语音接入设计（POOL-MULTI-PROVIDER-DESIGN）

> 状态：已评审定稿（用户四项决策已确认）· 实现由 Trae 分期
> 日期：2026-12-03 · Trae
> 上游文档：`docs/POOL-GOVERNANCE-DESIGN.md`（下称 SPEC v1，其 §8 分期计划延伸至 P4–P6）
> 本文档与 v1 冲突时，以本文档为准。

---

## 1. 背景与目标

池目前只管「智谱的 LLM 线路」。用户还有火山方舟、阿里云百炼、腾讯 tokenHub 等平台的资源包/免费额度（LLM、向量、TTS、ASR、图像、3D），希望全部收进治理台：

1. **面板按平台分 tab**：智谱｜火山方舟｜阿里云百炼｜腾讯 tokenHub（本期预留空位）；
2. **每平台统一 Key 入口**（AES-GCM 加密落盘，线路继承、可单线覆盖）+ **测通按钮（全模态）**；
3. **多单位额度**：token 照旧自动扣减；字符 / 分钟 / 小时 / 张数先**登记观测**（余量 + 到期倒计时，不自动扣）；
4. **语音真接入**（P5/P6）：baodian 的 TTS/ASR 从 edge-tts/local-asr 扩展出火山云端线路（走池、扣额度），languageTV 随后。

用户已确认的四个决策：

| 决策点 | 结论 |
|---|---|
| 非 token 额度 | 先登记观测；token 类照常自动扣；上报协议预留 unit 字段 |
| 语音模型用途 | **真正接入替换**（单独分期，见 §7） |
| 测通范围 | **全模态一步到位**（探针矩阵见 §5，高成本模态默认不真调用） |
| 腾讯 tokenHub | 预留 provider 空位，拿到 Key/清单后填配置即接入 |

## 2. 数据模型扩展（pool-state.json v2）

```jsonc
{
  "version": 2,
  "providers": [                       // 新增：平台注册表
    { "id": "zhipu",          "name": "智谱",          "protocol": "openai",
      "baseUrl": "https://open.bigmodel.cn/api/paas/v4",
      "keyCipher": null,                 // 平台统一 Key，可空（线路各自带 Key 时不填）
      "enabled": true, "createdAt": "…", "updatedAt": "…" },
    { "id": "volcano-ark",    "name": "火山方舟",      "protocol": "ark",     "…": "…" },
    { "id": "aliyun-bailian", "name": "阿里云百炼",    "protocol": "openai",  "…": "…" },
    { "id": "tencent-tokenhub", "name": "腾讯 tokenHub", "protocol": "openai", "keyCipher": null, "…": "…" }
  ],
  "lines": [{ "…": "…",
    // keyCipher 变为可空：为空时回落 providers[id].keyCipher（线路覆盖 > 平台统一 Key）
    "modality": "llm"                  // 新增：llm | embedding | tts | asr | image | 3d | omni（默认 llm）
  }],
  "packs": [{ "…": "…",
    "unit": "token",                   // 新增：token(默认) | char | second | minute | image | request
    "modality": "llm"                  // 新增：与 line.modality 同枚举，面板分组用
  }]
}
```

规则：

- **Key 解析顺序**：`line.keyCipher`（非空）→ `providers[line.providerId].keyCipher` → 无 Key（线路不参与 dispatch，面板标「缺 Key」）；
- **unit=token 的包**维持现有全部语义（余量分摊、紧迫优先、停线规则）；
- **非 token 包**只做展示与观测：面板显示余量/到期倒计时/紧迫标签，**不参与**停线判定与调度紧迫排序（调度只认 token 包）；
- `modality != 'llm'` 的线路**不进入 chat dispatch**（它们不是对话线路），仅供面板管理、测通与 P5/P6 语音接入使用。

## 3. API 扩展（/api/pool/*）

| 端点 | 说明 |
|---|---|
| `GET /api/pool/providers` | 平台列表（Key 只回掩码） |
| `POST /api/pool/providers` | 新增平台（id/name/protocol/baseUrl） |
| `PATCH /api/pool/providers/{id}` | 改名称/baseUrl/enabled |
| `PUT /api/pool/providers/{id}/key` | 设置平台统一 Key（明文只过回环，落盘即 AES-GCM 密文；body 空串=清除） |
| `DELETE /api/pool/providers/{id}` | 删除（有关联线路时拒绝） |
| `POST /api/pool/lines/{id}/test` | 测通（按 modality 分派探针，返回 ok/延迟/摘要），见 §5 |
| `POST /api/pool/lines` 等 | 现有 CRUD 不变，keyCipher 允许为空、新增 modality |
| `POST /api/pool/usage` | **预留** `unit`+`amount` 字段（本期只落账不扣非 token 包，P5 启用） |

## 4. 面板（按平台 tab）

- 池管理页顶部加平台 tab（智谱｜火山方舟｜阿里云百炼｜腾讯 tokenHub），每个 tab 内「平台统一 Key + 测通入口 + 线路列表 + 资源包列表」；
- 统一 Key 输入框：写入即加密落盘，回显只给掩码；「测通平台 Key」按钮对该平台任一 llm 线路跑一次最廉价探针；
- 线路表格加「模态」列（llm/embedding/tts/…分组着色）与「测通」按钮；资源包表格加「单位」列，非 token 包显示单位徽标与「观测中（不自动扣减）」标注；
- 腾讯 tab 空态：「已预留，待录入 Key 与模型清单」。

## 5. 测通探针矩阵（全模态）

| modality | 探针 | 额度代价 |
|---|---|---|
| llm | chat：`max_tokens=1`，1 句 ping | ≈1 token |
| embedding | `/embeddings` 1 条短文本 | ≈10 token |
| tts | 合成 ≤10 字符（Ark: unidirectional TTS；百炼: cosyvoice） | ≤10 字符 |
| asr | 内置 ~1 秒静音 wav 转写（Ark 录音文件识别 / fun-asr） | ≈1–2 秒 |
| omni | 按 llm 探针（多模态对话 1 token） | ≈1 token |
| image / 3d | **默认不真调用**（生成即烧 1 张/1 次重推理），只做 Key 有效性校验 +（平台支持时）列模型；UI 勾选「真生成一张」才真调 | 0（默认） |

- 测通结果落 events.jsonl（`pool.line.test`），面板按钮旁显示最近一次结果与延迟；
- 探针按 `providers[].protocol` 分派（openai 兼容直连；ark 的 TTS/ASR 走各自 endpoint）。

## 6. 首批数据录入清单

### 火山方舟（volcano-ark · ark 协议 · https://ark.cn-beijing.volces.com/api/v3 · 试用期 2026-12-03 起半年，额度到期 **2027-06-03**）

| 模型 | 类型 | 额度 | unit | modality |
|---|---|---|---|---|
| glm-5-4-261123 | LLM | 500,000 | token | llm |
| deepseek-v4-1-flash-economy-261017 | LLM | 500,000 | token | llm |
| Doubao-embedding-vision / -embedding / -embedding-large | 向量 | 各 500,000 | token | embedding |
| Doubao-Seed-TTS-3.0 | 语音合成 | 5,000 | char | tts |
| Doubao-Seed-Audio-1.0（音频生成） | 语音合成 | 60 | minute | tts |
| Doubao-Seed-Audio-1.5 | 语音合成 | 60 | minute | tts |
| Doubao-流式语音识别-2.0 / -录音文件识别-2.0 | 语音识别 | 各 20 | hour | asr |
| Doubao-语音播客 | 语音播客 | 1,000,000 | token | tts |
| Doubao-Seed3D-2.0 / Hyper3D-Gen2 / Hitem3D-2.0 | 3D | 2,000,000 / 150,000 / 500,000 | token | 3d |

### 阿里云百炼（aliyun-bailian · openai 兼容 · https://dashscope.aliyuncs.com/compatible-mode/v1 · 到期 **2027-02-04**）

| 模型 | 类型 | 额度 | unit | modality |
|---|---|---|---|---|
| qwen3.8-max / Deepseek-v4-pro-0813 / qwen3.7-plus | LLM | 各 1,000,000 | token | llm |
| qwen3.5-ocr | OCR | 1,000,000 | token | llm |
| qwen3.5-omni-plus | 全模态 | 1,000,000 | token | omni |
| wan2.7-image-pro / wan2.7-image | 图像 | 各 50 | image | image |
| cosyvoice-v3.5-plus / cosyvoice-v3.5-flash | 语音合成 | 各 10,000 | char | tts |
| fun-asr | 语音识别 | 36,000 | second | asr |

### 腾讯 tokenHub

仅注册 provider（tab 预留），无 Key、无线路、无包。

> **2026-12-03 更新**：用户已提供 tokenHub 体验包清单并录入（Key 仍待录）——
> deepseek-v4.1-flash-1017 与 glm-5.3 各赠 1,000,000 token（modality llm，
> priority 400/410）；hy-3d-3.6 与 hy-3d-polygen-image-3.0 各赠 100 积分
> （modality 3d，unit=credit 新增枚举值）；到期均为 2027-12-03。credit 单位
> 与 char/秒 等一样只登记观测、不自动扣减、不参与停线。

### 讯飞星辰（xfyun-xinghuo · openai 兼容 · https://spark-api-open.xf-yun.com/v1 · 2026-12-04 录入）

| 模型 | 类型 | 额度 | unit | modality | 到期 |
|---|---|---|---|---|---|
| spark-x2.6 | LLM | 1,000,000,000（新用户赠送，**不开通后付费**） | token | llm | 2027-01-04 |
| Spark-X2.6-4B / Spark-X2.6-1.7B / Spark-X2.5-4B | LLM | 限时免费（包额度占位 9,999,999，实际以平台限速限量为准） | token | llm | 2026-12-31 |
| PaddleOCR-VL-1.6 / DeepSeek-OCR / HunyuanOCR | OCR | 限时免费（同上） | token | llm | 2026-12-31 |
| Qwen3-Embedding-8B | 向量 | 限时免费（同上） | token | embedding | 2026-12-31 |
| Qwen3-Reranker-8B | 重排序 | 限时免费（同上） | token | **reranker（P4 后新增模态）** | 2026-12-31 |

- **reranker 模态**（R-016）：重排序既非对话也非向量，独立枚举——探针只做
  零额度 Key/可达性校验（同 image/3d 风格），且永不进入 chat dispatch
  （调度白名单仍只有 llm/legacy 空值）；
- 「不开通后付费」语义由 R-010 免费承接：spark-x2.6 的显式包到期/耗尽即
  停线，不会回落到钱包按量计费；
- 限时免费包到期（2026-12-31）同样自动停线；
- Key（讯飞 APIPassword）未录：面板「讯飞星辰」tab 统一 Key 入口粘贴后，
  llm/embedding 线路自动进调度（reranker 仍仅面板管理）。

### 硅基流动（siliconflow · openai 兼容 · https://api.siliconflow.cn/v1 · 2026-12-04 录入）

| 模型 | 类型 | 额度 | unit | modality | 到期 |
|---|---|---|---|---|---|
| FunAudioLLM/SenseVoiceSmall | 语音识别 | 免费档（包占位 999.9万 字符） | char | asr | 2027-12-31（占位） |
| FunAudioLLM/CosyVoice2-0.5B | 语音合成 | 赠金折算 ≤32万 字符（¥16 ÷ ¥0.05/千字符） | char | tts | 2027-03-04（注册 90 天占位） |
| BAAI/bge-m3 | 向量 | 免费档（占位 999.9万） | char | embedding | 2027-12-31（占位） |

- **语音优先录入**（用户指定）：SenseVoice（ASR·免费）+ CosyVoice2（TTS·赠金）
  构成 P5 语音接入的硅基主力；OpenAI 兼容 `/audio/speech` 与
  `/audio/transcriptions`，P4 探针直接可用；
- 新用户赠金 **¥16**（官方 2026 口径，国内站），全平台共享——CosyVoice2 折算包
  是上限口径，实际以账户余额为准；免费档 RPM 1000/分钟/模型；
- fish-speech-1.5 / IndexTTS-2 在售（按 UTF-8 字节计价）与免费档 LLM
  （Qwen3-8B 等）暂未录入，需要时面板补录；
- Key（用户自填）：面板「硅基流动」tab 统一 Key 入口粘贴后，三条线路均
  可测通；免费档占位日期仅为展示与停线兜底。

### 平台 Key

- 火山方舟 Key：用户已在对话中提供，**由用户在面板「统一 Key」入口自行粘贴**（明文不过 git、不进日志）；
- 百炼 Key：待用户在面板输入（加密落盘）；
- 腾讯：待定。

> **2026-12-03 实测补充**：①三平台 Key 均已由用户在面板录入（方舟 Key 已轮换）；
> 方舟 llm（glm-5-4-261123）与百炼 llm（qwen3.8-max）测通真实通过。②方舟的
> embedding 模型按名称直连返回 404 `InvalidEndpointOrModel.NotFound`
> ——方舟免费额度类模型绑定**推理接入点**，需在方舟控制台创建后把线路的
> 「模型名」改成 `ep-xxx` 接入点 ID（面板线路编辑即可，无需改代码）。
> ③方舟 TTS/ASR 走豆包语音网关（openspeech.bytedance.com，X-Api-Key +
> X-Api-Resource-Id，探针已按官方格式实现，见 `internal/pool/probe.go`）；
> 实测方舟 API Key 在该网关权威报 401/403——**语音体系需要单独的语音专属
> Key**（Agent Plan 专属 Key 或新版语音控制台签发）。拿到后在 5 条 TTS/ASR
> 线路上用「线路级 Key 覆盖平台 Key」粘贴即可，无需改数据模型。

## 7. 语音真接入（P5/P6，单独排期）

- **P5 · baodian**：TTS 现为本地 edge-tts（免费）、ASR 为 local-asr/whisper + 号池线路。改造为「语音线路可配」：设置页/治理台把 tts/asr 线路纳入调度，baodian 语音调用走池（Ark unidirectional TTS、流式/录音文件 ASR），用量按 char/second 上报（启用 §3 的 unit 上报，非 token 包开始自动扣减——与 §1 决策「先登记观测」的衔接：**登记期结束、接入完成后**该平台包转为自动扣）；
- **P6 · languageTV**：调研其语音链路后接同一协议；
- edge-tts / local-asr 保留为离线兜底（对齐池的失联回落哲学）。

## 8. 分期与验收

| 期 | 内容 | 验收要点 |
|---|---|---|
| **P4** 治理台多平台（lingua-ops） | provider 注册表 + 统一 Key + 平台 tab + 全模态测通 + unit/modality 字段 + §6 全部数据录入 | 面板四个 tab 可见；方舟/百炼包录入与到期正确；统一 Key 加密落盘（密文 v1: 前缀、明文不落盘不进 git）；llm 线路测通实测通过；tts/asr 探针实测消耗 ≤ 声明代价；go test 全绿；dispatch 行为与 P1 完全一致（非 llm 线路不进 chat） |
| **P5** baodian 语音接入 | TTS/ASR 可选火山线路、走池扣额度、unit 上报 | baodian 用火山 TTS 合成一段真实音频；ASR 转写一段真实录音；面板观测到 char/second 扣减；云端失败回落 edge-tts/local-asr |
| **P6** languageTV 语音 + 收尾 | TV 语音接入 + 文档收口 | TV 一次真实语音调用落账（project=languageTV） |

## 9. 安全与边界

- 平台统一 Key 明文只出现在回环请求体与本进程内存，落盘即密文（沿用现有 AES-256-GCM、`v1:` 前缀）；
- 对话中粘贴过的方舟 Key 视为已暴露面，落池后建议在方舟控制台轮换一次；
- 本期不动调度算法语义：chat dispatch 的候选、排序、停线规则与 P1 完全一致（回归用例保护）；
- image/3d 包不自动扣减、不参与停线——「停线防计费」语义只对 token 包成立，面板明示。
