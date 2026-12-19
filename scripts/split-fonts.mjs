/**
 * cn-font-split：把沐瑶软笔手写体 TTF 切成 unicode-range 分包（DESIGN.md §3.5）。
 *
 * 前置：把 Muyao-Softbrush.ttf 放到 assets/fonts/（获取方式见 DESIGN.md §15.3，
 *       猫啃网 https://www.maoken.com/freefonts/1309.html 可下载并生成授权证书）。
 * 用法：npm i -D cn-font-split && npm run fonts:split
 *
 * 跑完后检查 public/fonts/muyao/result.css 里的 font-family 名称，
 * 必须与 styles/main.css 的 --font-hand 堆栈第一项对齐。
 */
import { fontSplit } from 'cn-font-split';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

await fontSplit({
  input: join(root, 'assets', 'fonts', 'muyao-softbrush.ttf'),
  outDir: join(root, 'public', 'fonts', 'muyao'),
});

console.log('✓ 分包完成：public/fonts/muyao/result.css');
console.log('  下一步：在 index.html 里加 <link rel="stylesheet" href="/fonts/muyao/result.css">');
