/**
 * 生成竖向无缝纸张 tile（DESIGN.md §4.2）。
 *
 * 背景"随页面滚动"后，长页面需要竖向重复；直接 repeat 会在上下边界露出接缝。
 * 解法：把源图上下镜像堆叠成 2 倍高的 tile——
 *   [ 原图 ][ 原图的垂直镜像 ]
 * 循环边界两侧像素互为镜像、严格吻合，任何缩放下都不出缝（经典 mirror-tile 技法）。
 *
 * 用法：npm run texture:tile
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', 'public', 'textures', 'paper-crumpled-source.jpg');
const out = join(here, '..', 'public', 'textures', 'paper-crumpled-tile.webp');

const meta = await sharp(src).metadata();
const top = await sharp(src).toBuffer();
const bottom = await sharp(src).flip().toBuffer(); // 垂直镜像

const info = await sharp({
  create: {
    width: meta.width,
    height: meta.height * 2,
    channels: 3,
    background: { r: 255, g: 255, b: 255 },
  },
})
  .composite([
    { input: top, left: 0, top: 0 },
    { input: bottom, left: 0, top: meta.height },
  ])
  .webp({ quality: 80 })
  .toFile(out);

console.log(`✓ ${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
