import { hashString } from '../../lib/hash';

/**
 * DESIGN.md §5.1 全站唯一的蜡笔滤镜定义，App 挂载一次。
 *
 * 每个变体是一条完整管线：
 *   feTurbulence(低频) → feDisplacementMap  把几何"揉歪"（线不直、圈不圆）
 *   → feTurbulence(高频) → feColorMatrix   生成颗粒 alpha：噪声和 < 1.23 处半透、< 0.46 处全透
 *   → feComposite(in)                      笔触被"咬"出透纸白点 —— 蜡笔间隙的来源
 *
 * 8 个种子变体由 crayonFilterId() 按内容 hash 分配，
 * 避免所有下划线歪得一模一样（比直线更假）。
 * 注意：颗粒在位移之后叠加，纹理钉在纸面上而笔触在动——正是蜡笔擦过纸的物理逻辑。
 */

const VARIANTS: Array<[wobbleSeed: number, grainSeed: number]> = [
  [3, 11],
  [7, 5],
  [13, 2],
  [2, 17],
  [5, 23],
  [11, 29],
  [17, 7],
  [23, 3],
];

export function crayonFilterId(seed: string): string {
  return `crayon-f-${hashString(seed) % VARIANTS.length}`;
}

export function CrayonFilters() {
  return (
    <svg
      aria-hidden="true"
      className="absolute h-0 w-0 overflow-hidden"
      focusable="false"
    >
      <defs>
        {VARIANTS.map(([s1, s2], i) => (
          <filter
            key={i}
            id={`crayon-f-${i}`}
            // 细长笔画的 bbox 高度只有几像素，百分比Region要足够宽，否则位移/描边会被裁
            x="-6%"
            y="-250%"
            width="112%"
            height="600%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.05"
              numOctaves="3"
              seed={s1}
              result="wob"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="wob"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
              result="disp"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              seed={s2}
              result="noise"
            />
            {/* alpha' = 1.3(r+g+b) - 0.6：约 27% 面积半透、2% 面积咬穿成白点 */}
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.3 1.3 1.3 0 -0.6"
              result="grain"
            />
            <feComposite in="disp" in2="grain" operator="in" />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
