/**
 * 简笔画 → SVG 矢量化（potrace 追踪）。
 *
 * 用法：brew install potrace && node scripts/trace-sketch.mjs <输入.png> <输出.svg>
 *
 * 管线：sharp 放大到 ~1000px（potrace 在小图上追踪曲线质量差）→ 灰度 →
 * 阈值二值化 → 手写 PBM（potrace 的输入格式，sharp 不直接输出）→ potrace -s。
 * 手绘线条在 213px 原图上锯齿会顺着放大保留，所以二值化前先轻微 blur 抹掉毛边。
 */
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const [, , inputArg, outputArg] = process.argv;
if (!inputArg || !outputArg) {
  console.error('用法: node scripts/trace-sketch.mjs <输入.png> <输出.svg>');
  process.exit(1);
}
const input = resolve(here, '..', inputArg);
const output = resolve(here, '..', outputArg);

// 1) 放大 + 灰度 + 轻微模糊
const meta = await sharp(input).metadata();
const targetW = 1000;
const { data, info } = await sharp(input)
  .resize({ width: targetW })
  .blur(0.6)
  .grayscale()
  .raw()
  .toBuffer({ resolveWithObject: true });

// 2) 二值化 → PBM（P4 二进制格式）
//    阈值取 128 的灰度中点；alpha 通道在此图上不参与（白底黑线）
const w = info.width;
const h = info.height;
const rowBytes = Math.ceil(w / 8);
const bitmap = Buffer.alloc(rowBytes * h);
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const g = data[y * w + x];
    if (g < 128) {
      bitmap[y * rowBytes + (x >> 3)] |= 0x80 >> (x & 7); // 黑 = 1
    }
  }
}
const pbm = Buffer.concat([
  Buffer.from(`P4\n${w} ${h}\n`),
  bitmap,
]);
const pbmPath = join(here, 'trace-tmp.pbm');
writeFileSync(pbmPath, pbm);

// 3) potrace 追踪 → SVG
execFileSync('potrace', ['-s', '--flat', '-o', output, pbmPath]);
rmSync(pbmPath);
console.log(`✓ ${output}  (${meta.width}x${meta.height} → ${w}px 追踪)`);
