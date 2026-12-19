/**
 * 手绘路径生成器（DESIGN.md §5.1 的"手写贝塞尔"）。
 *
 * 所有函数接收一个种子随机数生成器：同一种子 → 同一形状，刷新/换设备都稳定。
 * 控制点带随机小偏移，再经 Catmull-Rom 平滑成三次贝塞尔 —— 出来的线
 * 永远不是笔直的，但也不会狂野到失控。
 */
import { hashString } from './hash';

export type Rand = () => number;

/** mulberry32：把字符串种子变成稳定的 0~1 随机流 */
export function rngFrom(seed: string): Rand {
  let a = hashString(seed) >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = [number, number];

const f = (n: number) => n.toFixed(1);

/** 折线点列 → Catmull-Rom 平滑贝塞尔 path（端点不闭合） */
function smooth(pts: Pt[]): string {
  const n = pts.length;
  if (n < 2) return '';
  const at = (i: number): Pt => pts[Math.min(Math.max(i, 0), n - 1)];
  const d = [`M ${f(pts[0][0])} ${f(pts[0][1])}`];
  for (let i = 0; i < n - 1; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    d.push(
      `C ${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)}, ` +
        `${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)}, ` +
        `${f(p2[0])} ${f(p2[1])}`,
    );
  }
  return d.join(' ');
}

/**
 * 微歪的横向笔画（下划线 / 高亮带 / 删除线共用）。
 * 整体带一点随机起落（tilt），节点带 ±2px 抖动。
 */
export function roughLinePath(w: number, y: number, r: Rand): string {
  const n = Math.max(5, Math.round(w / 80));
  const tilt = (r() - 0.5) * 3;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = Math.max(1, Math.min(w - 1, (w / n) * i + (r() - 0.5) * 3));
    pts.push([i === 0 ? 2 : i === n ? w - 2 : x, y + (r() - 0.5) * 4 + (tilt * i) / n]);
  }
  return smooth(pts);
}

/**
 * 不闭合的手绘圈（§5.1"像小孩画圈接不上头"）：扫过约 340°，半径逐点 ±4.5% 抖动。
 */
export function roughEllipsePath(w: number, h: number, r: Rand): string {
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - 3;
  const ry = h / 2 - 3;
  const a0 = -Math.PI / 2 - 0.3 + r() * 0.6;
  const sweep = Math.PI * 2 * (0.9 + r() * 0.04); // ≈324°~331°，故意接不上头
  const n = 18;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = a0 + (sweep * i) / n;
    const jr = 1 + (r() - 0.5) * 0.09;
    pts.push([cx + Math.cos(t) * rx * jr, cy + Math.sin(t) * ry * jr]);
  }
  return smooth(pts);
}

/** 波浪线：2.6 个波峰，振幅带随机衰减 */
export function wavyPath(w: number, h: number, r: Rand): string {
  const n = 22;
  const amp = h * 0.26;
  const mid = h * 0.55;
  const phase = r() * Math.PI * 2;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([
      2 + (w - 4) * t,
      mid + Math.sin(t * Math.PI * 2 * 2.6 + phase) * amp * (0.75 + r() * 0.5) + (r() - 0.5) * 2,
    ]);
  }
  return smooth(pts);
}

/** 螺旋：2.1~2.5 圈随手画 */
export function spiralPath(w: number, h: number, r: Rand): string {
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) / 2 - 3;
  const turns = 2.1 + r() * 0.4;
  const a0 = r() * Math.PI * 2;
  const n = 36;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const ang = a0 + t * Math.PI * 2 * turns;
    const rad = R * (0.15 + 0.85 * t) * (1 + (r() - 0.5) * 0.08);
    pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
  }
  return smooth(pts);
}

/** 随手一笔（flick）：短促的斜弧，像笔尖快速划过 */
export function flickPath(w: number, h: number, r: Rand): string {
  const n = 6;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([4 + (w - 8) * t, h * (0.78 - 0.5 * t) + (r() - 0.5) * 5]);
  }
  return smooth(pts);
}

/**
 * 竖向微歪线（blockquote 的蜡笔竖笔触）：坐标直接按 (x≈6, y=0..h) 生成。
 */
export function roughVLinePath(h: number, r: Rand): string {
  const n = Math.max(5, Math.round(h / 60));
  const tilt = (r() - 0.5) * 3;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    pts.push([
      6 + (r() - 0.5) * 3,
      i === 0 ? 2 : i === n ? h - 2 : (h / n) * i + (r() - 0.5) * 4 + (tilt * i) / n,
    ]);
  }
  return smooth(pts);
}

/**
 * 锯齿线（zig）：漫画式强调记号。峰尖上挑、谷底浅，上下不对称才像手画的。
 * 故意不做平滑——尖角是它的特点，歪扭交给 wobble 滤镜。
 */
export function zigzagPath(w: number, h: number, r: Rand): string {
  const peaks = Math.max(3, Math.round(w / 46));
  const n = peaks * 2;
  const mid = h * 0.52;
  const amp = h * 0.3;
  const d: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = 2 + ((w - 4) * i) / n + (r() - 0.5) * 2.5;
    const up = i % 2 === 1;
    const y = up ? mid - amp * (0.75 + r() * 0.35) : mid + amp * (0.3 + r() * 0.25);
    d.push(`${i === 0 ? 'M' : 'L'} ${f(x)} ${f(y)}`);
  }
  return d.join(' ');
}

/**
 * 连环圈线（loops）：长蛇式 cursive 圈圈（ℓℓℓ 的感觉）。
 * 长辐旋轮线：x 前进速度略慢于圆周速度 → 自动成环；圈数随宽度自适应。
 */
export function loopsPath(w: number, h: number, r: Rand): string {
  const n = Math.max(2, Math.min(5, Math.round(w / 64))); // 圈数
  const A = Math.min(h * 0.3, ((w - 4) / (Math.PI * 2 * n)) * 1.18); // 保证成环的半径
  const mid = h * 0.58;
  const steps = 16 * n;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const th = t * Math.PI * 2 * n;
    pts.push([
      2 + t * (w - 4) - A * Math.sin(th) + (r() - 0.5) * 1.2,
      mid + A * Math.cos(th) * (0.92 + r() * 0.16),
    ]);
  }
  return smooth(pts);
}

/**
 * 叉叉（cross）：2~3 道互相交叉的微曲短线，像随手打的 X / 星号。
 * 返回多段 subpath（M…Q…），单个 <path> 即可整体描边。
 */
export function crossPath(w: number, h: number, r: Rand): string {
  const n = r() > 0.5 ? 3 : 2; // 3 道 = 星号感，2 道 = X
  const R = Math.min(w, h) / 2 - 2;
  const cx = w / 2 + (r() - 0.5) * 3;
  const cy = h / 2 + (r() - 0.5) * 3;
  const base = r() * Math.PI;
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const ang = base + (i * Math.PI) / n + (r() - 0.5) * 0.15;
    const x1 = cx - Math.cos(ang) * R;
    const y1 = cy - Math.sin(ang) * R;
    const x2 = cx + Math.cos(ang) * R;
    const y2 = cy + Math.sin(ang) * R;
    const mx = (x1 + x2) / 2 + (r() - 0.5) * 4;
    const my = (y1 + y2) / 2 + (r() - 0.5) * 4;
    parts.push(`M ${f(x1)} ${f(y1)} Q ${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`);
  }
  return parts.join(' ');
}
