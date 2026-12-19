import { useId, useMemo } from 'react';
import { crayonFilterId } from './CrayonFilters';
import { cx, STROKE_CLASS, type WrapProps } from './common';
import { useElementSize } from './useElementSize';
import { rngFrom, roughLinePath } from '../../lib/rough';

interface Props extends WrapProps {
  /** 上下留出的呼吸 padding px */
  padY?: number;
}

const BANDS = 4;
const BAND_OPACITY = 0.32; // §5.3 视觉浓度 ≤ 35%

/**
 * 蜡笔涂抹高亮（DESIGN.md §5.2）：4 道平行宽笔横扫过文字，
 * 稀疏纹理垫底，字保持 ink 色 —— 灰系"荧光笔"。
 */
export function CrayonHighlight({
  children,
  color = 'crayon',
  seed,
  className,
  padY = 6,
}: Props) {
  const [ref, size] = useElementSize<HTMLSpanElement>();
  const id = seed ?? useId();

  const bands = useMemo(() => {
    if (!size) return [];
    const r = rngFrom(id);
    const arr: Array<{ d: string; thickness: number }> = [];
    const inner = size.h - padY * 2;
    for (let i = 0; i < BANDS; i++) {
      const y = padY + (inner * (i + 0.5)) / BANDS;
      arr.push({ d: roughLinePath(size.w, y, r), thickness: Math.max(4, (inner / BANDS) * 0.85) });
    }
    return arr;
  }, [size, id, padY]);

  return (
    <span ref={ref} className={cx('relative inline-block', className)}>
      {size && (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          className="absolute overflow-visible"
        >
          {bands.map((b, i) => (
            <path
              key={i}
              d={b.d}
              filter={`url(#${crayonFilterId(id + '#' + i)})`}
              className={STROKE_CLASS[color]}
              strokeWidth={b.thickness}
              strokeLinecap="round"
              fill="none"
              opacity={BAND_OPACITY}
            />
          ))}
        </svg>
      )}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
