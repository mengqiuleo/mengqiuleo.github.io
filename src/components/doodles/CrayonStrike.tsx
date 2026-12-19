import { useId, useMemo } from 'react';
import { crayonFilterId } from './CrayonFilters';
import { cx, STROKE_CLASS, type WrapProps } from './common';
import { useElementSize } from './useElementSize';
import { rngFrom, roughLinePath } from '../../lib/rough';

/**
 * 蜡笔删除线（DESIGN.md §9.3）：不是普通 text-decoration，而是
 * **涂抹了好几笔**——3~4 道大致平行、但各自歪一点的宽蜡笔笔触
 * 交叠划过文字，像下笔的人越划越用力的随手涂抹。
 *
 * 质感纪律：
 * - 第一笔最重（0.75），后面几笔淡（0.45~0.6），叠加处自然加深；
 * - 每笔角度独立（±4deg）、位置在文字中部散开，不是整齐排队；
 * - 笔宽 3.5~5px 且走颗粒滤镜，缝隙里字还能透出来——保持可读。
 * 道数与角度由种子稳定决定，同一段文字刷新后涂抹形状不变。
 */
export function CrayonStrike({ children, color = 'ink', seed, className }: WrapProps) {
  const [ref, size] = useElementSize<HTMLSpanElement>();
  const id = seed ?? useId();

  const strokes = useMemo(() => {
    if (!size) return [];
    const r = rngFrom(id);
    const count = 3 + Math.floor(r() * 2); // 3~4 笔
    const top = size.h * 0.34;
    const band = size.h * 0.34;
    return Array.from({ length: count }, (_, i) => {
      const y = Math.max(2, Math.min(size.h - 2, top + (band * i) / (count - 1) + (r() - 0.5) * size.h * 0.08));
      return {
        key: i,
        d: roughLinePath(size.w, y, r),
        rot: (r() - 0.5) * 8, // -4 ~ +4 deg，各笔不同
        opacity: i === 0 ? 0.75 : 0.45 + r() * 0.15,
        width: 3.5 + r() * 1.5,
        dx: (r() - 0.5) * 3,
        main: i === 0, // 只有第一笔带错位淡笔叠涂（控制滤镜元素总数）
      };
    });
  }, [size, id]);

  return (
    <span ref={ref} className={cx('relative inline-block', className)}>
      {size && (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          className="absolute inset-0 overflow-visible"
        >
          {strokes.map((s) => (
            <g key={s.key} transform={`translate(${s.dx} 0) rotate(${s.rot} ${size.w / 2} ${size.h / 2})`}>
              <path
                d={s.d}
                filter={`url(#${crayonFilterId(id + '#' + s.key)})`}
                className={STROKE_CLASS[color]}
                strokeWidth={s.width}
                strokeLinecap="round"
                fill="none"
                opacity={s.opacity}
              />
              {s.main && (
                <path
                  d={s.d}
                  filter={`url(#${crayonFilterId(id + '#' + s.key + '~')})`}
                  className={STROKE_CLASS[color]}
                  strokeWidth={s.width * 0.75}
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.4}
                  transform="translate(1.5,-1.5)"
                />
              )}
            </g>
          ))}
        </svg>
      )}
      {children}
    </span>
  );
}
