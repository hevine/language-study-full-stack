-- 模型资源包（R-009）：账户级的 token 赠款/购买包，按模型生效。
-- 一条线路 = 平台 + Key + 模型；资源包是钱的维度，不参与 Key 轮换本身，
-- 只做两件事：①按实际消耗估算余量（结合 ai_gen_runs）；②调度时「快过期且有余量」的线路优先。
-- initial_tokens 是用户从平台控制台抄来的快照；snapshot_at 之后本系统产生的消耗才从余量里扣。

CREATE TABLE IF NOT EXISTS llm_packs (
  id             TEXT PRIMARY KEY,
  user_id        TEXT NOT NULL DEFAULT 'local',
  label          TEXT NOT NULL,
  model          TEXT NOT NULL DEFAULT '*',
  initial_tokens INTEGER NOT NULL,
  expires_at     TEXT NOT NULL,
  snapshot_at    TEXT NOT NULL,
  note           TEXT,
  enabled        INTEGER NOT NULL DEFAULT 1,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_llm_packs_user ON llm_packs(user_id, model);
