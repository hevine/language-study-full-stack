/**
 * 日韩题解析写法规范化（定点补丁，可重复执行）。
 *
 *   npm run normalize:grammar-explanation           只看差异，不写库
 *   npm run normalize:grammar-explanation -- --apply 备份后写库
 *
 * 为什么要单独做：
 *   日语 124 道真题里，语法题的解析原本用「と」「面白い」这类通用词描述考点，
 *   韩语题的解析则直接引用整句，短词尾（-고 / -았/었）不写进规范写法就匹配不到。
 *   语法点挂接只认引号里的句型标注，这些题因此挂不到语法节点。
 *   这里把考点改写成语法库里的规范写法并用引号标注，例如
 *     「と」       → 「〜ないと」       （JP-216）
 *     「面白い」   → 「ほど〜ない」     （JP-032）
 *     整句末尾加 [문법: 「-고」]        （KR-018）
 *   同时保留原句语境，不改变答案与选项。
 *
 * 覆盖范围：questions.explanation 与 exam_items.explanation。
 * 后者是题目来源；只改前者会在题目重新同步时被旧解析覆盖。
 * 每条补丁都带原文精确匹配，原文变了就报错停下，不会误改别的题。
 * 写库前把命中行的原值备份到 .data/grammar-explanation-backup-<时间>.json。
 */
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { env } from '../server/src/config/env';
import { resolveGrammarTags } from '../server/src/content/knowledge/questionGrammar';

interface ExplanationPatch {
  language: 'ja' | 'ko';
  /** questions.source_ref，与 exam_items.id 一致 */
  sourceRef: string;
  /** 期望命中的语法点节点编码，用于自校验 */
  grammarCode: string;
  /** 旧解析（精确匹配） */
  from: string;
  /** 新解析：考点句型改用语法库里的规范写法并加引号 */
  to: string;
}

const PATCHES: ExplanationPatch[] = [
  {
    language: 'ja' as const,
    sourceRef: 'imp-ja-2026-dfbbb792-49',
    grammarCode: 'ja.grammar.jp-215',
    from: '正确语序为「昨日からの大雪で」，★处填「大雪」。',
    to: '正确语序为「昨日からの大雪で」，★处填「大雪」；「〜から〜で」表示由前项原因产生后项结果。',
  },
  {
    language: 'ja' as const,
    sourceRef: 'imp-ja-2026-dfbbb792-50',
    grammarCode: 'ja.grammar.jp-032',
    from: '句意为“没有比数学更有趣的东西”，★处为「面白い」。',
    to: '句意为“没有比数学更有趣的东西”，★处为「ほど〜ない」；「ほど〜ない」表示“不如……那样……”。',
  },
  {
    language: 'ja' as const,
    sourceRef: 'imp-ja-2026-dfbbb792-52',
    grammarCode: 'ja.grammar.jp-216',
    from: '句意为“没有车或摩托的话生活不便”，★处为「と」。',
    to: '句意为“没有车或摩托的话生活不便”，★处为「〜ないと」；「〜ないと」表示不满足前项就会出现不好的结果。',
  },

  // ---- 韩语：22 题全部在解析里显式标注考点句型，避免短词尾被通用匹配漏掉 ----
  {
    language: 'ko',
    sourceRef: 'ko-2024-full-0',
    grammarCode: 'ko.grammar.kr-018',
    from: '여자가 “오늘 오후에 결론부터 쓰고, 부록은 내일 정리할게요”라고 했으므로 지금 할 일은 결론 작성. 부록은 내일이므로 B는 순서가 틀렸다.',
    to: '여자가 “오늘 오후에 결론부터 쓰고, 부록은 내일 정리할게요”라고 했으므로 지금 할 일은 결론 작성. 부록은 내일이므로 B는 순서가 틀렸다. [문법: 「-고」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-0',
    grammarCode: 'ko.grammar.kr-019',
    from: '“예약한 시간에 십 분 이상 자리에 없으면 자동으로 취소”가 근거. A는 바뀐 내용과 반대, D는 “두 시간 단위로 예약”을 잘못 옮긴 것.',
    to: '“예약한 시간에 십 분 이상 자리에 없으면 자동으로 취소”가 근거. A는 바뀐 내용과 반대, D는 “두 시간 단위로 예약”을 잘못 옮긴 것. [문법: 「-(으)면」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-0',
    grammarCode: 'ko.grammar.kr-020',
    from: '“예산이 줄어서 장비 대여가 문제”라고 직접 말했다. A·B·D는 언급되지 않았다.',
    to: '“예산이 줄어서 장비 대여가 문제”라고 직접 말했다. A·B·D는 언급되지 않았다. [문법: 「-아서/어서」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-1',
    grammarCode: 'ko.grammar.kr-226',
    from: '“기억은 저장이 아니라 재구성에 가깝습니다”가 중심 문장. D는 “구체적일수록 정확하다고 믿기 쉽지만 오히려 반대”와 모순된다.',
    to: '“기억은 저장이 아니라 재구성에 가깝습니다”가 중심 문장. D는 “구체적일수록 정확하다고 믿기 쉽지만 오히려 반대”와 모순된다. [문법: 「-이 아니라」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-4',
    grammarCode: 'ko.grammar.kr-027',
    from: '‘꿋꿋이’는 굳세고 단단한 태도로 버티는 모양이므로 ‘굳세게’가 가장 가깝다.',
    to: '‘꿋꿋이’는 굳세고 단단한 태도로 버티는 모양이므로 ‘굳세게’가 가장 가깝다. [문법: 「-았/었」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-3',
    grammarCode: 'ko.grammar.kr-222',
    from: '실적 부진이 구조 조정의 원인이므로 ‘이유로’가 맞다. ‘덕분에’는 긍정적 결과에 쓰인다.',
    to: '실적 부진이 구조 조정의 원인이므로 ‘이유로’가 맞다. ‘덕분에’는 긍정적 결과에 쓰인다. [문법: 「N(으)로」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-4',
    grammarCode: 'ko.grammar.kr-020',
    from: '설득력이 떨어지는 이유는 근거가 부족하기 때문이므로 ‘빈약해서’가 알맞다.',
    to: '설득력이 떨어지는 이유는 근거가 부족하기 때문이므로 ‘빈약해서’가 알맞다. [문법: 「-아서/어서」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-2',
    grammarCode: 'ko.grammar.kr-068',
    from: '‘빈 수레가 요란하다’는 내용이 없을수록 겉으로 요란하게 굴다는 뜻. B는 ‘서투른 무당이 장구 탓’, C는 ‘급할수록 돌아가라’에 가깝다.',
    to: '‘빈 수레가 요란하다’는 내용이 없을수록 겉으로 요란하게 굴다는 뜻. B는 ‘서투른 무당이 장구 탓’, C는 ‘급할수록 돌아가라’에 가깝다. [문법: 「-(으)ㄹ수록」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-3',
    grammarCode: 'ko.grammar.kr-027',
    from: '‘못마땅하다’는 마음에 들지 않다는 뜻이므로 A가 정답.',
    to: '‘못마땅하다’는 마음에 들지 않다는 뜻이므로 A가 정답. [문법: 「-았/었」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2024-full-7',
    grammarCode: 'ko.grammar.kr-019',
    from: '“어떤 도시는 조명의 색과 시간을 조정해 이 문제를 줄였다”가 근거. A는 “일정 수준을 넘으면 효과가 줄어든다”와 반대, D는 본문과 반대.',
    to: '“어떤 도시는 조명의 색과 시간을 조정해 이 문제를 줄였다”가 근거. A는 “일정 수준을 넘으면 효과가 줄어든다”와 반대, D는 본문과 반대. [문법: 「-(으)면」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2024-full-8',
    grammarCode: 'ko.grammar.kr-046',
    from: '마지막 문장 “밝기가 곧 안전이라는 공식은 이제 다시 검토되어야 한다”가 필자의 주장이다.',
    to: '마지막 문장 “밝기가 곧 안전이라는 공식은 이제 다시 검토되어야 한다”가 필자의 주장이다. [문법: 「-아야 하다」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-7',
    grammarCode: 'ko.grammar.kr-076',
    from: '“사람은 예외 상황에서 무엇을 해야 하는지 연습할 기회를 잃는다”가 부작용으로 제시되었다.',
    to: '“사람은 예외 상황에서 무엇을 해야 하는지 연습할 기회를 잃는다”가 부작용으로 제시되었다. [문법: 「-(으)ㄴ/는지」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-8',
    grammarCode: 'ko.grammar.kr-223',
    from: '마지막 문장에서 “효율만이 아니라 … 연습할 수 있는 구조를 함께 설계해야 한다”고 했으므로 조건부 수용이다.',
    to: '마지막 문장에서 “효율만이 아니라 … 연습할 수 있는 구조를 함께 설계해야 한다”고 했으므로 조건부 수용이다. [문법: 「-만이 아니라」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-7',
    grammarCode: 'ko.grammar.kr-018',
    from: '“주장과 근거의 관계를 남기고, 예시와 수식을 버린다”가 그대로 근거가 된다.',
    to: '“주장과 근거의 관계를 남기고, 예시와 수식을 버린다”가 그대로 근거가 된다. [문법: 「-고」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-8',
    grammarCode: 'ko.grammar.kr-041',
    from: '“처음에는 주장을 찾고, 두 번째에는 … 근거가 몇 개인지 세면서 읽는다”가 제안하는 방법이다.',
    to: '“처음에는 주장을 찾고, 두 번째에는 … 근거가 몇 개인지 세면서 읽는다”가 제안하는 방법이다. [문법: 「-(으)면서」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2024-full-9',
    grammarCode: 'ko.grammar.kr-225',
    from: '평가 기준: ① 입장이 첫 문단에서 분명한가 ② 구체적 경험이 한 가지 이상 있는가 ③ 반대 입장에 대한 언급이 있는가 ④ 문단 간 연결이 자연스러운가.',
    to: '평가 기준: ① 입장이 첫 문단에서 분명한가 ② 구체적 경험이 한 가지 이상 있는가 ③ 반대 입장에 대한 언급이 있는가 ④ 문단 간 연결이 자연스러운가. [문법: 「-(으)십시오」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2025-full-9',
    grammarCode: 'ko.grammar.kr-225',
    from: '평가 기준: ① 두 입장을 병렬로 나열하지 않고 상황 기준을 제시하는가 ② 구체적 사례가 있는가 ③ 결론이 앞의 논의와 연결되는가.',
    to: '평가 기준: ① 두 입장을 병렬로 나열하지 않고 상황 기준을 제시하는가 ② 구체적 사례가 있는가 ③ 결론이 앞의 논의와 연결되는가. [문법: 「-(으)십시오」]',
  },
  {
    language: 'ko',
    sourceRef: 'ko-2026-full-9',
    grammarCode: 'ko.grammar.kr-225',
    from: '평가 기준: ① 자료의 수치를 정확히 인용했는가 ② 수치를 해석하는 문장이 있는가 ③ 해결 방향을 한 가지 이상 제시했는가 ④ 문어체로 일관되었는가.',
    to: '평가 기준: ① 자료의 수치를 정확히 인용했는가 ② 수치를 해석하는 문장이 있는가 ③ 해결 방향을 한 가지 이상 제시했는가 ④ 문어체로 일관되었는가. [문법: 「-(으)십시오」]',
  },
];

const apply = process.argv.includes('--apply');
const db = new Database(env.dbPath);
db.pragma('busy_timeout = 5000');

const findQuestion = db.prepare('SELECT id, explanation FROM questions WHERE source_ref = ?');
const findItem = db.prepare('SELECT id, explanation FROM exam_items WHERE id = ?');

interface Row {
  id: string;
  explanation: string;
}

type Pending = {
  patch: ExplanationPatch;
  question: Row;
  item: Row | null;
};

const pending: Pending[] = [];
let failed = false;

for (const patch of PATCHES) {
  // 新解析必须真的能命中目标语法点，否则写进库也是白改
  const tags = resolveGrammarTags(patch.language, { sectionKey: 'grammar', explanation: patch.to });
  if (!tags.some((tag) => tag.code === patch.grammarCode)) {
    console.error(`✗ ${patch.sourceRef}：改写后的解析挂不到 ${patch.grammarCode}（命中 ${tags.map((t) => t.code).join(', ') || '无'}）`);
    failed = true;
    continue;
  }

  const questions = findQuestion.all(patch.sourceRef) as Row[];
  if (questions.length !== 1) {
    console.error(`✗ ${patch.sourceRef}：题池命中 ${questions.length} 行，应为 1 行`);
    failed = true;
    continue;
  }
  const question = questions[0];
  const item = (findItem.get(patch.sourceRef) as Row | undefined) ?? null;
  if (!item) console.error(`! ${patch.sourceRef}：卷面表没有对应行，只改题池`);

  for (const [where, row] of [
    ['题池', question],
    ['卷面', item],
  ] as const) {
    if (!row) continue;
    if (row.explanation === patch.to) continue;
    if (row.explanation !== patch.from) {
      console.error(`✗ ${patch.sourceRef} ${where}解析与预期原文不一致：${row.explanation}`);
      failed = true;
    }
  }
  pending.push({ patch, question, item });
}

if (failed) {
  db.close();
  process.exit(1);
}

const todo = pending.filter(({ patch, question, item }) =>
  question.explanation !== patch.to || (item && item.explanation !== patch.to),
);
if (todo.length === 0) {
  console.log('解析写法已是规范版，无需改动。');
  db.close();
  process.exit(0);
}

for (const { patch, question, item } of todo) {
  console.log(`· ${patch.sourceRef} → ${patch.grammarCode}`);
  console.log(`  旧：${question.explanation}`);
  console.log(`  新：${patch.to}`);
  if (item && item.explanation !== question.explanation) {
    console.log(`  卷面旧：${item.explanation}`);
  }
}

if (!apply) {
  console.log(`\n共 ${todo.length} 条待改。未写库；加 --apply 生效。`);
  db.close();
  process.exit(0);
}

const backupPath = path.join(
  path.dirname(env.dbPath),
  `grammar-explanation-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
);
fs.writeFileSync(
  backupPath,
  `${JSON.stringify(
    {
      at: new Date().toISOString(),
      rows: todo.map(({ patch, question, item }) => ({
        sourceRef: patch.sourceRef,
        question: { id: question.id, explanation: question.explanation },
        item: item ? { id: item.id, explanation: item.explanation } : null,
      })),
    },
    null,
    2,
  )}\n`,
  'utf8',
);

const writeQuestion = db.prepare('UPDATE questions SET explanation = ? WHERE id = ?');
const writeItem = db.prepare('UPDATE exam_items SET explanation = ? WHERE id = ?');
db.transaction(() => {
  for (const { patch, question, item } of todo) {
    writeQuestion.run(patch.to, question.id);
    if (item) writeItem.run(patch.to, item.id);
  }
})();
db.close();
console.log(`\n已改写 ${todo.length} 条解析（题池 + 卷面），备份：${backupPath}`);
