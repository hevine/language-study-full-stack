/**
 * 韩语分级词库自检（npm run check:ko-graded）
 *
 * 打印各级条数 / 考纲覆盖 / 精讲比例 / 频段与词源分布；
 * 结构合法性（编码连续、词形唯一、枚举、精讲字段完整）在 koGraded 模块加载时已校验，
 * 这里再核对「级别条数与元数据一致」「各级非空」，任何一项不过即退出码 1。
 */
import { KO_GRADED_LEVELS, KO_GRADED_SOURCE, KO_GRADED_WORDS } from '../server/src/content/koGraded';
import { KO_WORDS } from '../server/src/content/koLexicon';
import { KO_LEVELS } from '../server/src/catalog/ko';

const catalog = new Map(KO_LEVELS.map((level) => [level.id, level.vocab]));
const levels = KO_GRADED_LEVELS();
const words = KO_GRADED_WORDS();

let failures = 0;
const fail = (msg: string) => {
  failures += 1;
  console.log(`  ✗ ${msg}`);
};

console.log(`来源：${KO_GRADED_SOURCE()}`);
console.log(`总计：${words.length} 条（精讲 ${words.filter((w) => w.detailed).length} 条）\n`);

const gradedTerms = new Set(words.map((w) => w.term));
const curated = KO_WORDS.filter((w) => !gradedTerms.has(w.term));

let cumulative = 0;
for (const lv of levels) {
  const rows = words.filter((w) => w.level === lv.id);
  const curatedN = curated.filter((w) => w.level === lv.id).length;
  const need = catalog.get(lv.id) ?? 0;
  cumulative += rows.length + curatedN;
  const cov = need ? `${((cumulative / need) * 100).toFixed(1)}%` : '—';
  const det = rows.filter((w) => w.detailed).length;
  const ok = rows.length === lv.count && rows.length > 0;
  if (!ok) fail(`${lv.id} 标注 ${lv.count}，实际 ${rows.length}`);
  console.log(
    `  ${ok ? '✓' : '✗'} ${lv.id} ${lv.name}: 分级 ${rows.length} + 内置 ${curatedN} / 累计 ${cumulative} / 考纲 ${need}（累计覆盖 ${cov}，精讲 ${det}）`,
  );
}

// 规范「必填 8 列」：任何一条缺记忆法/例句/译文都算不合格
const THEMES = new Set([
  '人际交往', '休闲旅游', '判断表达', '动作变化', '媒体沟通', '学习成长',
  '学校职场', '情感态度', '日常生活', '时间数量', '消费经济', '消费购物',
  '社会文化', '科技社会', '自然', '身体健康',
]);
const POS = new Set(['名', '动', '形', '副']);
let incomplete = 0;
let badExample = 0;
let badTheme = 0;
for (const w of words) {
  if (!w.mnemonic || !w.example || !w.exampleCn || !w.detailed) {
    if (incomplete < 5) console.log(`  ✗ ${w.code} ${w.term} 缺记忆法/例句/译文`);
    incomplete += 1;
  }
  const len = w.example.length;
  if (
    len < 8 ||
    len > 24 ||
    !/[.?!]$/.test(w.example) ||
    !(w.example.includes('요') || w.example.includes('니다'))
  ) {
    if (badExample < 5) console.log(`  ✗ ${w.code} ${w.term} 例句不合规：${w.example}`);
    badExample += 1;
  }
  if (!THEMES.has(w.theme)) {
    if (badTheme < 5) console.log(`  ✗ ${w.code} ${w.term} 主题「${w.theme}」不在 16 类`);
    badTheme += 1;
  }
  if (!w.pos.split('・').every((part) => POS.has(part))) {
    fail(`${w.code} ${w.term} 词性「${w.pos}」不在枚举`);
  }
  if (!/[가-힣]/.test(w.term)) fail(`${w.code} 词形不含韩文：${w.term}`);
}
if (incomplete > 0) fail(`${incomplete} 条缺必填的精讲三字段`);
if (badExample > 0) fail(`${badExample} 条例句不合规（8–24 字 / 敬体 / 句末标点）`);
if (badTheme > 0) fail(`${badTheme} 条主题不在 16 类`);

const freqDist: Record<string, number> = {};
const originDist: Record<string, number> = {};
for (const w of words) {
  freqDist[w.freq] = (freqDist[w.freq] ?? 0) + 1;
  originDist[w.origin] = (originDist[w.origin] ?? 0) + 1;
}
console.log('\n频段：', freqDist);
console.log('词源：', originDist);

if (failures > 0) {
  console.error(`\n韩语分级词库自检失败 ${failures} 项`);
  process.exit(1);
}
console.log('\n韩语分级词库自检通过。');