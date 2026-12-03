/**
 * AI 记忆面板（R-007，设计文档 §5.3）。
 *
 * 记忆的透明与可控是个性化的信任基础：
 * - 语义记忆：蒸馏出的稳定事实（带置信度），可删单条 —— 删了就是真没了；
 * - 教学策略：程序记忆，只展示，怎么教由蒸馏置信度决定；
 * - 情景记忆：会话摘要时间线，可删单条、可一键清空（物理删除，语义记忆不动）。
 */
import { useCallback, useEffect, useState } from 'react';
import { api } from '../../api';
import { useApp } from '../../store';
import type { MemorySnapshot } from '../../agentTypes';

function confidenceChip(confidence: number): string {
  const pct = Math.round(confidence * 100);
  if (pct >= 80) return 'chip chip-ok';
  if (pct >= 60) return 'chip chip-accent';
  return 'chip chip-warn';
}

export default function MemoryPanel() {
  const { language } = useApp();
  const [memory, setMemory] = useState<MemorySnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const refresh = useCallback(() => {
    api
      .agentMemoryGet(language)
      .then((res) => setMemory(res.memory))
      .catch((err: Error) => setError(err.message));
  }, [language]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const removeSemantic = async (key: string) => {
    if (!window.confirm(`删除这条记忆「${key}」？画像里它立刻消失，下次蒸馏才可能重新长出来。`)) return;
    setBusy(`semantic:${key}`);
    try {
      await api.agentMemoryDeleteSemantic(key, language);
      refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const removeEpisode = async (id: string) => {
    setBusy(`episode:${id}`);
    try {
      await api.agentMemoryDeleteEpisodes(language, { id });
      refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const clearEpisodes = async () => {
    if (!window.confirm('清空全部情景记忆？语义记忆与错题记录不受影响，此操作不可恢复。')) return;
    setBusy('episodes:all');
    try {
      await api.agentMemoryDeleteEpisodes(language, { all: true });
      refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="memory-panel">
      <div className="memory-panel-head">
        <span>
          {memory
            ? `语义记忆 ${memory.semantic.length} 条 · 教学策略 ${memory.teaching.length} 条 · 情景记录 ${memory.episodes.length} 条`
            : '正在读取…'}
        </span>
        {memory?.planCompletion7 !== null && memory?.planCompletion7 !== undefined ? (
          <span className="hint">近 7 日计划完成率 {Math.round(memory.planCompletion7 * 100)}%</span>
        ) : null}
        {memory?.lastDistillAt ? (
          <span className="hint">
            上次蒸馏 {new Date(memory.lastDistillAt).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
          </span>
        ) : null}
      </div>

      {error ? <p className="run-step-error">{error}</p> : null}

      <div className="memory-panel-section">
        <span className="memory-panel-title">语义记忆（它记住的你）</span>
        {!memory || memory.semantic.length === 0 ? (
          <p className="hint">
            还没有稳定事实。连续使用几天、或做几次批改/复习，蒸馏会从你的情景记录里提炼（比如目标考试、薄弱项、兴趣话题）。
          </p>
        ) : (
          <ul className="memory-fact-list">
            {memory.semantic.map((fact) => (
              <li key={fact.key}>
                <span className={confidenceChip(fact.confidence)} title={`置信度 ${Math.round(fact.confidence * 100)}%`}>
                  {Math.round(fact.confidence * 100)}%
                </span>
                <span className="memory-fact-key">{fact.key}</span>
                <span className="memory-fact-value">{fact.value}</span>
                <button
                  className="btn btn-sm"
                  disabled={busy === `semantic:${fact.key}`}
                  onClick={() => void removeSemantic(fact.key)}
                >
                  删除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="memory-panel-section">
        <span className="memory-panel-title">教学策略（它怎么教你）</span>
        {!memory || memory.teaching.length === 0 ? (
          <p className="hint">还没有沉淀出教学策略。它会从「你用哪种讲法学得动」的证据里慢慢学。</p>
        ) : (
          <ul className="memory-fact-list">
            {memory.teaching.map((item) => (
              <li key={item.strategy}>
                <span className={confidenceChip(item.confidence)}>{Math.round(item.confidence * 100)}%</span>
                <span className="memory-fact-value">{item.strategy}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="memory-panel-section">
        <span className="memory-panel-title">
          情景记忆（它记得你们做过什么）
          {memory && memory.episodes.length > 0 ? (
            <button className="btn btn-sm" disabled={busy === 'episodes:all'} onClick={() => void clearEpisodes()}>
              {busy === 'episodes:all' ? '清空中…' : '全部清空'}
            </button>
          ) : null}
        </span>
        {!memory || memory.episodes.length === 0 ? (
          <p className="hint">还没有情景记录。每结束一次会话，它会异步写一条摘要卡（模型没应答时用模板，不缺账）。</p>
        ) : (
          <ul className="memory-episode-list">
            {memory.episodes.map((episode) => (
              <li key={episode.id}>
                <div className="memory-episode-head">
                  <span className="hint">
                    {new Date(episode.createdAt).toLocaleString('zh-CN', {
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {episode.topics.slice(0, 3).map((topic) => (
                    <span key={topic} className="chip">
                      {topic}
                    </span>
                  ))}
                  <button
                    className="btn btn-sm"
                    disabled={busy === `episode:${episode.id}`}
                    onClick={() => void removeEpisode(episode.id)}
                  >
                    删除
                  </button>
                </div>
                <p className="memory-episode-summary">{episode.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
