/** 临时探针：验证「路由到最近的场景」还是「反问」，用来解释评测缺口 */
import { runAgent, type AgentEvent } from '../../server/src/agent/core';
import { buildRuntime } from '../../server/src/agent/evals/harness';

const cases = [
  { lang: 'ja', mode: 'craft', query: '这句敬语对不对', text: '部長が説明していただきました。', helpLevel: 'L2' },
  { lang: 'ja', mode: 'craft', query: '把这句话改成敬语：明日行きます', text: '明日行きます', helpLevel: 'L2' },
  { lang: 'ja', mode: 'craft', query: '先生に「もう一度言ってください」って言っちゃった、失礼かな', text: '', helpLevel: 'L2' },
  { lang: 'en', mode: 'ask', query: '为啥选B啊', text: 'The passage argues that sleep consolidates memory.', helpLevel: 'L1' },
];

for (const item of cases) {
  let scene = '';
  let clarified = false;
  let err = '';
  for await (const event of runAgent({ ...item, userId: 'probe' } as never, buildRuntime(item.lang as 'ja')) as AsyncIterable<AgentEvent>) {
    if (event.type === 'done') scene = event.run.scene;
    if (event.type === 'clarify') clarified = true;
    if (event.type === 'error') err = event.message;
  }
  console.log(`${clarified ? 'CLARIFY' : scene || `ERR:${err.slice(0, 50)}`}\t← ${item.query}`);
}
