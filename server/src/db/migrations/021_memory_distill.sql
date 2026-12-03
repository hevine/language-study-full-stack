-- 记忆蒸馏地基（R-007 / 设计文档 AI-WORKBENCH-PERSONALIZATION-DESIGN.md §4/§5 P3）
-- memory_episodes：情景记忆（会话摘要卡），可归档（遗忘机制）
-- user_profiles 增列：semantic（语义记忆，带 confidence 的稳定事实）+ teaching_style（程序记忆，教学策略）
-- 合并规则是确定性代码：LLM 只提建议，改不改、置信度怎么变由代码决定。

CREATE TABLE IF NOT EXISTS memory_episodes (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL DEFAULT 'local',
  lang       TEXT NOT NULL DEFAULT 'en',
  session_id TEXT,
  summary    TEXT NOT NULL,
  topics     TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  archived   INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_memory_episodes_user ON memory_episodes(user_id, lang, created_at DESC);

ALTER TABLE user_profiles ADD COLUMN semantic TEXT NOT NULL DEFAULT '[]';
ALTER TABLE user_profiles ADD COLUMN teaching_style TEXT NOT NULL DEFAULT '[]';
