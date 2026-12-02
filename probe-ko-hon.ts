import { scanKorean } from './server/src/agent/adapters/ko';

const wrong = [
  '부장님이 어제 회의에 참석했습니다.',
  '부장님이 보고서를 읽었습니다.',
  '선생님이 교실에 왔습니다.',
  '어머니가 밥을 먹었습니다.',
  '할머니가 집에 있었다.',
  '사장님이 내일 출장을 갑니다.',
  '제가 사장님께 선물을 주었습니다.',
  '부장님이 말씀드렸습니다.',
  '팀장님이 결과를 확인했습니다.',
];

const clean = [
  '부장님께서 말씀하셨습니다.',
  '선생님이 교실에 오십니다.',
  '어머니가 요리를 하셨어요.',
  '저는 매일 한국어를 공부합니다.',
  '제가 사장님께 선물을 드렸습니다.',
  '할머니가 진지를 드셨습니다.',
  '사장님이 아직 안 오셨습니다.',
  '우리 함께 갑시다.',
  '내일 날씨가 좋겠습니다.',
  '동생이 밥을 먹었습니다.',
  '선생님이 좋습니다.',
  '부장님이 오라고 했습니다.',
  '부장님이 진지를 드시고 커피를 마셨습니다.',
  '혼자 사는 사람이 많아졌습니다.',
  '선생님, 질문이 있습니까?',
  '그는 어제 도서관에서 책을 읽었습니다.',
];

console.log('== 错句（应命中）');
for (const s of wrong) {
  const hits = scanKorean(s);
  console.log(
    hits.length ? '✓' : '✗ 漏',
    s,
    '→',
    hits.map((h) => `${h.ruleId}「${h.quote}」⇒${h.suggestion}`).join(' | ') || '无',
  );
}

console.log('\n== 正确句（必须零命中）');
let falsePositives = 0;
for (const s of clean) {
  const hits = scanKorean(s);
  if (hits.length) {
    falsePositives += hits.length;
    console.log('✗ 误报', s, '→', hits.map((h) => `${h.ruleId}「${h.quote}」`).join(' | '));
  }
}
console.log(`误报合计 ${falsePositives} 处 / ${clean.length} 句`);
