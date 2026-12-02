/**
 * 离线数据 B1-1：把「没有题的知识点」导成任务清单，交给批处理发电机。
 *
 * 为什么按知识点补题，而不是再造几套卷子：
 *   学情诊断的闭环是「交卷 → 归因到知识点 → 推薄弱点 → 取题练」。现在 20313 个知识点里
 *   只有 458 个挂得上题（2.3%），取题这一步在 97.7% 的知识点上直接断掉 ——
 *   再补卷子只是把同一片区域铺厚，缺口一点没动。
 *
 *   npx tsx scripts/batch/buildQuestionTasks.ts --lang ja --limit 40
 *   npx tsx scripts/batch/buildQuestionTasks.ts --lang ja --kind grammar --level N3
 *
 * 产出 scripts/batch/out/questions-tasks-<lang>.jsonl，交给工作台的 job-generic 跑。
 */
import fs from 'node:fs';
import path from 'node:path';
import { closeDb, db } from '../../server/src/db';

function arg(name: string, fallback = ''): string {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const OUT_DIR = path.resolve(process.cwd(), 'scripts', 'batch', 'out');

interface PointRow {
  id: string;
  code: string;
  language: string;
  kind: string;
  name: string;
  name_local: string;
  level_band: string;
  section_key: string;
  exam_weight: number;
  meta_json: string;
}

const LANG_LABEL: Record<string, string> = { en: '英语', ja: '日语', ko: '韩语' };
const LEVEL_LABEL: Record<string, string> = {
  en: 'CEFR 级别', ja: 'JLPT 级别', ko: 'TOPIK 级别',
};

/** 只补「能出客观题」的节点：语法点、词汇、题型技巧；主题/考试根节点不出题 */
const KIND_WEIGHT: Record<string, number> = {
  grammar: 0, vocab: 1, skill: 2, question_type: 3, topic: 9, exam: 9, error_rule: 9,
};

function buildSystem(language: string): string {
  return [
    `你是${LANG_LABEL[language]}考试的命题老师，为「外语考证宝典」写练习题。`,
    '硬性要求：',
    '1. 一次只出一道四选一单选题，四个选项互斥且只有一个正确；',
    '2. 题干、选项用目标语言；解析用简体中文，必须说明「正确项为什么对」以及「最容易误选的那一项为什么错」；',
    '3. 干扰项要像真考生的错法（近义混用、助词误用、时态错配、搭配错），不要凑无关词；',
    '4. 题目必须真正考到给定知识点，不能只是把这个知识点当背景；',
    '5. 只输出一个 JSON 对象，不要解释、不要 Markdown。',
    'JSON 结构：{"stem":"题干","options":["A","B","C","D"],"answerIdx":0,"explanation":"中文解析","difficulty":0.5}',
    'difficulty 取 0~1，按该级别考生的实际难度给（入门 0.2、中档 0.5、拉分 0.8）。',
  ].join('\n');
}

function buildUser(point: PointRow): string {
  let meta: Record<string, unknown> = {};
  try { meta = JSON.parse(point.meta_json) as Record<string, unknown>; } catch { /* 老数据可能是空对象 */ }
  const detail = Object.entries(meta)
    .filter(([, value]) => typeof value === 'string' || typeof value === 'number')
    .map(([key, value]) => `  ${key}: ${String(value)}`)
    .join('\n');
  return [
    `语种：${LANG_LABEL[point.language]}`,
    `级别：${point.level_band || '不限'}`,
    `知识点：${point.name}${point.name_local && point.name_local !== point.name ? `（${point.name_local}）` : ''}`,
    `编码：${point.code}`,
    `分项：${point.section_key || '综合'}`,
    detail ? `知识点补充信息：\n${detail}` : '',
    '',
    `请为这个知识点出一道题，级别与「${point.level_band || '该语种中档'}」相匹配。`,
  ].filter(Boolean).join('\n');
}

function main() {
  const lang = arg('lang', 'ja');
  const kind = arg('kind');
  const level = arg('level');
  const limit = Number(arg('limit', '60'));
  const perPoint = Number(arg('per', '1'));

  const rows = db.prepare(`
    SELECT kp.id, kp.code, kp.language, kp.kind, kp.name, kp.name_local, kp.level_band,
           kp.section_key, kp.exam_weight, kp.meta_json
      FROM knowledge_points kp
     WHERE kp.language = @lang
       AND kp.kind NOT IN ('exam', 'topic', 'error_rule')
       AND NOT EXISTS (SELECT 1 FROM question_knowledge qk WHERE qk.knowledge_point_id = kp.id)
       ${kind ? 'AND kp.kind = @kind' : ''}
       ${level ? 'AND kp.level_band = @level' : ''}
     ORDER BY CASE kp.kind WHEN 'grammar' THEN 0 WHEN 'vocab' THEN 1 WHEN 'skill' THEN 2 ELSE 3 END,
              kp.exam_weight DESC, kp.sort_idx ASC
     LIMIT @limit
  `).all({ lang, kind: kind || null, level: level || null, limit }) as PointRow[];

  const total = db.prepare(`
    SELECT COUNT(*) AS n FROM knowledge_points kp
     WHERE kp.language = ? AND kp.kind NOT IN ('exam','topic','error_rule')
       AND NOT EXISTS (SELECT 1 FROM question_knowledge qk WHERE qk.knowledge_point_id = kp.id)
  `).get(lang) as { n: number };

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const file = path.join(OUT_DIR, `questions-tasks-${lang}.jsonl`);
  const lines: string[] = [];
  for (const point of rows) {
    for (let copy = 0; copy < perPoint; copy += 1) {
      lines.push(JSON.stringify({
        id: `${point.code}#${copy + 1}`,
        system: buildSystem(point.language),
        user: copy === 0 ? buildUser(point) : `${buildUser(point)}\n\n注意：这是同一知识点的第 ${copy + 1} 道题，请换一个考查角度与语境，不要与前一道雷同。`,
        meta: {
          pointId: point.id,
          code: point.code,
          language: point.language,
          kind: point.kind,
          name: point.name,
          levelBand: point.level_band,
          sectionKey: point.section_key,
        },
      }));
    }
  }
  fs.writeFileSync(file, `${lines.join('\n')}\n`, 'utf8');

  console.log(`语种 ${lang}：可补题的知识点 ${total.n} 个，本次导出 ${rows.length} 个 / ${lines.length} 条任务`);
  console.log(`任务清单：${file}`);
  const byKind: Record<string, number> = {};
  for (const row of rows) byKind[row.kind] = (byKind[row.kind] ?? 0) + 1;
  console.log(`按类型：${Object.entries(byKind).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  void KIND_WEIGHT;
  closeDb();
}

main();
void LEVEL_LABEL;
