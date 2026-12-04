-- 每日计划按「用户 + 语种 + 日期」唯一。
-- 旧约束只有 (user_id, date)：同一天先生成日语计划、再切英语时，
-- 读写都会命中日语那一份，用户会在工作台看到并勾选错语种的任务。
-- SQLite 不能改内联 UNIQUE，只能重建表；数据原样搬迁。

CREATE TABLE daily_plans_new (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL,
  lang       TEXT NOT NULL,
  -- YYYY-MM-DD；用户 + 语种 + 日期唯一：当日该语种已生成则原样返回，不重复消耗 LLM
  date       TEXT NOT NULL,
  goal       TEXT NOT NULL DEFAULT '',
  intro      TEXT NOT NULL DEFAULT '',
  tasks      TEXT NOT NULL DEFAULT '[]',
  -- rule = 纯模板兜底；llm = 模型只做编排话术（选题配额始终是规则算的）
  source     TEXT NOT NULL DEFAULT 'rule',
  tokens     INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (user_id, lang, date)
);

INSERT INTO daily_plans_new (id, user_id, lang, date, goal, intro, tasks, source, tokens, created_at, updated_at)
  SELECT id, user_id, lang, date, goal, intro, tasks, source, tokens, created_at, updated_at
  FROM daily_plans;

DROP TABLE daily_plans;

ALTER TABLE daily_plans_new RENAME TO daily_plans;

CREATE INDEX IF NOT EXISTS idx_daily_plans_user ON daily_plans(user_id, date DESC);
