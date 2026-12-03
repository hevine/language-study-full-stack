-- AI 工作台个性化地基（R-006 / 设计文档 AI-WORKBENCH-PERSONALIZATION-DESIGN.md P1+P2）
-- 原则：learning_events 是唯一事实源（append-only，永不改写）；
--       user_profiles 是聚合结果，可随时由事件流重建（幂等）；
--       错题调度状态复用 loop_cards（ease/interval/reps/lapses/due_date），这里不建重复表。

CREATE TABLE IF NOT EXISTS learning_events (
  id       TEXT PRIMARY KEY,
  user_id  TEXT NOT NULL DEFAULT 'local',
  lang     TEXT NOT NULL DEFAULT 'en',
  -- practice.submitted | mistake.made | item.reviewed | plan.generated | session.completed
  type     TEXT NOT NULL,
  payload  TEXT NOT NULL DEFAULT '{}',
  at       TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_learning_events_user_time ON learning_events(user_id, lang, at DESC);
CREATE INDEX IF NOT EXISTS idx_learning_events_type ON learning_events(user_id, type, at DESC);

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id            TEXT NOT NULL,
  lang               TEXT NOT NULL,
  ability_matrix     TEXT NOT NULL DEFAULT '{}',
  level_estimate     TEXT NOT NULL DEFAULT '{}',
  pace               TEXT NOT NULL DEFAULT '{}',
  difficulty_comfort REAL NOT NULL DEFAULT 0.6,
  updated_at         TEXT NOT NULL,
  PRIMARY KEY (user_id, lang)
);

CREATE TABLE IF NOT EXISTS daily_plans (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL,
  lang       TEXT NOT NULL,
  -- YYYY-MM-DD；用户 + 日期唯一：当日已生成则原样返回，不重复消耗 LLM
  date       TEXT NOT NULL,
  goal       TEXT NOT NULL DEFAULT '',
  intro      TEXT NOT NULL DEFAULT '',
  tasks      TEXT NOT NULL DEFAULT '[]',
  -- rule = 纯模板兜底；llm = 模型只做编排话术（选题配额始终是规则算的）
  source     TEXT NOT NULL DEFAULT 'rule',
  tokens     INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (user_id, date)
);

CREATE INDEX IF NOT EXISTS idx_daily_plans_user ON daily_plans(user_id, date DESC);

-- 会话落库：内存 Map 重启即丢，这里持久化 tasks/sharedBag，重启后未过期会话可继续 enqueue/run
CREATE TABLE IF NOT EXISTS agent_sessions (
  session_id     TEXT PRIMARY KEY,
  user_id        TEXT NOT NULL,
  lang           TEXT NOT NULL,
  state          TEXT NOT NULL DEFAULT '{}',
  created_at     TEXT NOT NULL,
  last_active_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_agent_sessions_user ON agent_sessions(user_id, last_active_at DESC);
