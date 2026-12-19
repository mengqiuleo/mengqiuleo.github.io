import { useId, useMemo } from 'react';
import { crayonFilterId } from './CrayonFilters';
import { cx, STROKE_CLASS, type DoodleProps } from './common';
import { useElementSize } from './useElementSize';
import { rngFrom, roughLinePath, zigzagPath } from '../../lib/rough';

interface Props extends DoodleProps {
  /** 笔触带总高 px */
  height?: number;
  /** 蜡笔粗细 px */
  thickness?: number;
  /**
   * single 单笔（默认） | double 双横线（老师改作业式加重）| zig 锯齿强调线（漫画式）
   */
  variant?: 'single' | 'double' | 'zig';
}

/**
 * 手绘下划线（DESIGN.md §5.2）：重点标题下、导航激活态、链接 hover。
 * 每条线都走 §5.1 双层叠涂（主笔 + 错位淡笔），模拟蜡笔重涂的深浅。
 */
export function CrayonUnderline({
  color = 'crayon',
  seed,
  className,
  height = 16,
  thickness = 5,
  variant = 'single',
}: Props) {
  const [ref, size] = useElementSize<HTMLSpanElement>();
  const id = seed ?? useId();

  const lines = useMemo(() => {
    if (!size) return [] as Array<{ d: string; t: number }>;
    const r = rngFrom(id);
    if (variant === 'zig') {
      return [{ d: zigzagPath(size.w, height, r), t: thickness * 0.9 }];
    }
    if (variant === 'double') {
      return [
        { d: roughLinePath(size.w, height * 0.3, r), t: thickness },
        { d: roughLinePath(size.w, height * 0.74, r), t: thickness * 0.9 },
      ];
    }
    return [{ d: roughLinePath(size.w, height * 0.5, r), t: thickness }];
  }, [size, height, thickness, variant, id]);

  return (
    <span ref={ref} aria-hidden="true" className={cx('block', className)} style={{ height }}>
      {size && (
        <svg width={size.w} height={height} className="block overflow-visible">
          {lines.map((ln, i) => (
            <g key={i}>
              <path
                d={ln.d}
                filter={`url(#${crayonFilterId(id + '#' + i)})`}
                className={STROKE_CLASS[color]}
                strokeWidth={ln.t}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={ln.d}
                filter={`url(#${crayonFilterId(id + '#' + i + '~')})`}
                className={STROKE_CLASS[color]}
                strokeWidth={ln.t * 0.75}
                strokeLinecap="round"
                fill="none"
                opacity={0.4}
                transform="translate(1.5,-1.5)"
              />
            </g>
          ))}
        </svg>
      )}
    </span>
  );
}
