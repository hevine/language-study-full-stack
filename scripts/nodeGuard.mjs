/**
 * Node 版本守卫。
 *
 * better-sqlite3 是按 ABI 137（Node 24）编译的原生模块，单个 .node 文件无法同时
 * 兼容多个 ABI。用 Node 22（ABI 127）启动会抛 ERR_DLOPEN_FAILED，报错内容指向
 * better-sqlite3 而看不出真正原因，容易误判成「代码/迁移坏了」。
 *
 * 这里提前拦一道，把结论直接说出来。
 */
import { createRequire } from 'node:module';

const REQUIRED_ABI = 137; // Node 24.x
const REQUIRED_NODE = '24.12.0';
const ABI_NAME = { 127: 'Node 22', 131: 'Node 23', 137: 'Node 24' };

const abi = Number(process.versions.modules);

if (abi !== REQUIRED_ABI) {
  const cur = ABI_NAME[abi] ?? `ABI ${abi}`;
  const lines = [
    '',
    '  ✗ Node 版本不对，起不来。',
    '',
    `    当前:  Node ${process.version}  (ABI ${abi} / ${cur})`,
    `    需要:  Node ${REQUIRED_NODE}       (ABI ${REQUIRED_ABI})`,
    '',
    '    better-sqlite3 是原生模块，按 ABI 137 编译，只能被 Node 24 加载。',
    '    用 Node 22 跑会抛 ERR_DLOPEN_FAILED —— 那不是代码坏了，是解释器不对。',
    '',
    '  修法（任选一）:',
    '    1) 直接用绝对路径的 node',
    '         /usr/local/bin/npm run dev',
    '         (或 PATH=/usr/local/bin:$PATH npm run dev)',
    '    2) 把 /usr/local/bin 放到 PATH 前面，让 node 默认指向 24',
    '',
    '  注: 你自己的终端里 /usr/local/bin/node 本来就优先，正常 npm run dev 没问题；',
    '      只有被自带 Node 22 的环境（如某些 IDE / agent 沙箱）调用时才会踩到。',
    '',
  ];
  console.error(lines.join('\n'));
  process.exit(1);
}

// 顺带确认原生模块真的能加载，避免「版本对了但没装好」的沉默失败
try {
  const require = createRequire(import.meta.url);
  const Database = require('better-sqlite3');
  const db = new Database(':memory:');
  db.prepare('select 1').get();
  db.close();
} catch (err) {
  console.error(`\n  ✗ better-sqlite3 加载失败（Node 版本是对的，可能是没装好）：\n    ${err.message}\n`);
  console.error('  修法: 用 Node 24 重新安装原生模块\n    /usr/local/bin/npm rebuild better-sqlite3\n');
  process.exit(1);
}
