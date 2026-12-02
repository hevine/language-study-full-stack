/**
 * C2：路由例句回填。
 *
 * 背景：路由器是字符二元组重叠度打分（router.ts，阈值 0.16），match.examples
 * 只覆盖了书面说法，真实学员的口语说法 95/96 全部触发反问（召回 1%）。
 * 缺口清单：scripts/batch/out/router-gaps.md（95 条，按场景归类）。
 *
 * 本脚本把清单里的学员说法（去掉「｜」后面的引文）回填进对应 scene.json 的
 * match.examples，去重、保序、限流，然后本地复测召回率 —— 全程 0 token。
 *
 *   npx tsx scripts/batch/backfillExamples.ts --dry    # 只看不写
 *   npx tsx scripts/batch/backfillExamples.ts          # 写入 + 复测
 */
import fs from 'node:fs';
import path from 'node:path';
import { route } from '../../server/src/agent/core/router';
import { loadScenePacks } from '../../server/src/agent/scenes/loader';

const ROOT = path.resolve(path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..'));
const GAPS = path.join(ROOT, 'scripts/batch/out/router-gaps.md');
const SCENE_DIR = path.join(ROOT, 'server/src/agent/scenes');

const MAX_PER_SCENE = 28; // examples 太长会让 json 难维护，也压不住误匹配

const dry = process.argv.includes('--dry');

interface GapRow { scene: string; lang: string; utterance: string; full: string }

/** 解析 router-gaps.md 的表格行 */
function parseGaps(): GapRow[] {
  const rows: GapRow[] = [];
  for (const line of fs.readFileSync(GAPS, 'utf8').split('\n')) {
    const m = line.match(/^\|\s*([a-z-]+)\s*\|\s*(\w+)\s*\|\s*(.+?)\s*\|\s*$/);
    if (!m) continue;
    const [, scene, lang, cell] = m;
    const sep = cell.indexOf('｜');
    const utterance = (sep >= 0 ? cell.slice(0, sep) : cell).trim();
    rows.push({ scene, lang, utterance, full: cell.trim() });
  }
  return rows;
}

function sceneFile(id: string): string {
  return path.join(SCENE_DIR, id, 'scene.json');
}

function backfill(rows: GapRow[]): Map<string, string[]> {
  const added = new Map<string, string[]>();
  const grouped = new Map<string, string[]>();
  for (const row of rows) {
    const list = grouped.get(row.scene) ?? [];
    list.push(row.utterance);
    grouped.set(row.scene, list);
  }
  for (const [sceneId, utterances] of grouped) {
    const file = sceneFile(sceneId);
    if (!fs.existsSync(file)) {
      console.warn(`  ✗ ${sceneId}: scene.json 不存在，跳过 ${utterances.length} 条`);
      continue;
    }
    const scene = JSON.parse(fs.readFileSync(file, 'utf8'));
    const existing = new Set(scene.match.examples);
    const fresh: string[] = [];
    for (const text of utterances) {
      if (existing.has(text) || fresh.includes(text)) continue;
      if (scene.match.examples.length + fresh.length >= MAX_PER_SCENE) break;
      fresh.push(text);
    }
    if (dry) {
      console.log(`  [dry] ${sceneId}: +${fresh.length}/${utterances.length} 条`);
    } else if (fresh.length) {
      scene.match.examples = [...scene.match.examples, ...fresh];
      fs.writeFileSync(file, `${JSON.stringify(scene, null, 2)}\n`, 'utf8');
      console.log(`  ✓ ${sceneId}: ${scene.match.examples.length - fresh.length} → ${scene.match.examples.length} 条例句`);
    } else {
      console.log(`  = ${sceneId}: 无新增`);
    }
    added.set(sceneId, fresh);
  }
  return added;
}

/** 复测：把 95 条说法再过一遍路由，看能落到正确场景的比例 */
function probe(rows: GapRow[]): void {
  const scenes = loadScenePacks();
  const modes = ['ask', 'craft'];
  let hit = 0;
  const misses: string[] = [];
  for (const row of rows) {
    const ok = modes.some((mode) => {
      const result = route({ text: row.full, mode }, scenes);
      return result.scene?.id === row.scene;
    });
    if (ok) hit += 1;
    else misses.push(`${row.scene} ← ${row.utterance.slice(0, 40)}`);
  }
  console.log(`\n复测：${hit}/${rows.length} 正确路由（${((hit / rows.length) * 100).toFixed(1)}%）`);
  if (misses.length) {
    console.log(`仍失败 ${misses.length} 条：`);
    for (const miss of misses.slice(0, 12)) console.log(`  ${miss}`);
    if (misses.length > 12) console.log(`  … 等共 ${misses.length} 条`);
  }
}

function main(): void {
  const rows = parseGaps();
  console.log(`缺口清单：${rows.length} 条`);
  const byScene = rows.reduce<Record<string, number>>((m, r) => ((m[r.scene] = (m[r.scene] ?? 0) + 1), m), {});
  for (const [scene, count] of Object.entries(byScene)) console.log(`  ${scene}: ${count}`);
  console.log();
  backfill(rows);
  if (!dry) probe(rows);
}

main();
