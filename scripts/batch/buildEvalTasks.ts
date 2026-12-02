/**
 * 离线数据 C1-1：给 AI 工作台的 5 个场景生成「真实学员输入」金标用例。
 *
 * 为什么只让模型写「输入」，不让它写「期望」：
 *   期望里的 tools / verifyPass 是内核编排的产物，模型猜出来的必然和真实链路不一致，
 *   这样的用例一跑就红，红得还没意义，最后没人看。所以：
 *     · 模型负责产「学员真的会说出来的话」——这件事它最擅长，人工写又最费时；
 *     · 期望只保留「必须路由到这个场景」+ 条目上限，这两条与内核版本无关，不会腐坏。
 *
 *   npx tsx scripts/batch/buildEvalTasks.ts --per 6
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadScenePacks } from '../../server/src/agent/scenes/loader';

function arg(name: string, fallback = ''): string {
  const inline = process.argv.find((item) => item.startsWith(`--${name}=`));
  if (inline) return inline.slice(name.length + 3);
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const OUT_DIR = path.resolve(process.cwd(), 'scripts', 'batch', 'out');
const per = Number(arg('per', '6'));
const only = arg('scene');

const LANGS = ['en', 'ja', 'ko'] as const;
const LANG_LABEL: Record<string, string> = { en: '英语', ja: '日语', ko: '韩语' };

function buildSystem(scene: ReturnType<typeof loadScenePacks>[number]): string {
  return [
    `你在为一个外语学习 Agent 的「${scene.title}」场景写评测输入（金标用例）。`,
    `这个场景负责：${scene.match.signals.join('；') || scene.title}。`,
    `典型触发说法：${scene.match.examples.slice(0, 6).join(' / ')}`,
    '',
    '要求：',
    '1. 每条都必须是真实学习者会打出来的话——可以用错别字、口语、半截句、混合语言，但必须能听懂；',
    '2. 覆盖不同水平（初级到高级）、不同诉求（只要答案 / 要改 / 要讲道理）；',
    '3. 至少 2 条是「表面像别的场景、但其实是本场景」的干扰项；',
    '4. query 是学习者的问法，text 是那段学习材料原文（没有材料就留空字符串）；',
    '5. 不要重复已有用例的说法，不要写「请帮我润色」这种考试腔。',
    '',
    '只输出 JSON：{"cases":[{"lang":"en|ja|ko","mode":"ask|craft","query":"...","text":"...","helpLevel":"L0|L1|L2|L3","note":"一句中文说明这条考什么"}]}',
  ].join('\n');
}

function main() {
  const scenes = loadScenePacks().filter((scene) => (only ? scene.id === only : true));
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const lines: string[] = [];
  let count = 0;

  for (const scene of scenes) {
    const langs = Object.keys(scene.lang.exams).length ? Object.keys(scene.lang.exams) : [...LANGS];
    for (const lang of langs) {
      const user = [
        `目标语种：${LANG_LABEL[lang] ?? lang}`,
        `可用模式：${scene.modes.join(' / ')}`,
        `请写 ${per} 条这个语种的学习者输入。`,
      ].join('\n');
      lines.push(JSON.stringify({
        id: `${scene.id}:${lang}`,
        system: buildSystem(scene),
        user,
        meta: { scene: scene.id, lang, maxItems: 5, artifacts: scene.artifacts, helpDefault: scene.helpDefault },
      }));
      count += 1;
    }
  }

  const file = path.join(OUT_DIR, 'evals-tasks.jsonl');
  fs.writeFileSync(file, `${lines.join('\n')}\n`, 'utf8');
  console.log(`场景 ${scenes.length} 个 → 任务 ${count} 条（每场景每语种 ${per} 条）`);
  console.log(`任务清单：${file}`);
}

main();
