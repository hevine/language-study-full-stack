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
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const REQUIRED_ABI = 137; // Node 24.x
const REQUIRED_NODE = '24.12.0';
const ABI_NAME = { 127: 'Node 22', 131: 'Node 23', 137: 'Node 24' };

const abi = Number(process.versions.modules);

/**
 * 在常见安装位置里找一台 Node 24，找到就把它写进提示。
 * 不写死任何机器特定的路径：每台机器 Node 装在哪都不一样。
 */
function findNode24() {
  const home = os.homedir();
  const candidates = [];
  if (process.env.NODE24) candidates.push(process.env.NODE24);
  for (const p of process.env.PATH?.split(path.delimiter) ?? []) candidates.push(path.join(p, 'node'));
  candidates.push('/usr/local/bin/node', '/opt/homebrew/bin/node', '/opt/homebrew/opt/node@24/bin/node');
  for (const dir of [path.join(home, '.nvm', 'versions', 'node')]) {
    try {
      for (const v of fs.readdirSync(dir).sort().reverse()) candidates.push(path.join(dir, v, 'bin', 'node'));
    } catch { /* 没装在该位置 */ }
  }
  candidates.push(path.join(home, '.volta', 'bin', 'node'));
  for (const c of candidates) {
    try {
      const found = execFileSync(c, ['-p', 'process.versions.modules'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
      if (found === String(REQUIRED_ABI)) return c;
    } catch { /* 不存在或不可执行 */ }
  }
  return null;
}

if (abi !== REQUIRED_ABI) {
  const cur = ABI_NAME[abi] ?? `ABI ${abi}`;
  const node24 = findNode24();
  const fix = node24
    ? [
        '  这台机器上找到了 Node 24，任选一:',
        `    1) PATH=${path.dirname(node24)}:$PATH npm run dev`,
        `    2) 把 ${path.dirname(node24)} 放到 PATH 前面，让 node 默认指向 24`,
        '',
        `  注: 命中的是 ${node24}；之所以踩到，通常是当前环境（IDE / agent 沙箱）自带了别的 Node。`,
      ]
    : [
        '  这台机器上没找到 Node 24:',
        '    安装 Node 24（https://nodejs.org 或 nvm install 24），再把它的 bin 目录放到 PATH 前面。',
        '    也可以用 NODE24=/path/to/node 指定后重跑，安装脚本会把它放到 PATH 最前。',
      ];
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
    ...fix,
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
