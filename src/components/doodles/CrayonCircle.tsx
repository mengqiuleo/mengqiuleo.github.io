import { useId, useMemo } from 'react';
import { crayonFilterId } from './CrayonFilters';
import { cx, STROKE_CLASS, type WrapProps } from './common';
import { useElementSize } from './useElementSize';
import { rngFrom, roughEllipsePath } from '../../lib/rough';

interface Props extends WrapProps {
  /** 圈比内容外扩的 padding px */
  pad?: number;
  thickness?: number;
  /** 整圈透明度（§8.4 Skills 铅笔圈用 0.4） */
  opacity?: number;
}

/**
 * 不闭合的手绘圈（DESIGN.md §5.2）：圈住分类词 / 页码。
 * 圆是 ~328° 的开放弧（小孩画圈接不上头），第二笔错位淡扫。
 */
export function CrayonCircle({
  children,
  color = 'crayon',
  seed,
  className,
  pad = 8,
  thickness = 3.5,
  opacity = 1,
}: Props) {
  const [ref, size] = useElementSize<HTMLSpanElement>();
  const id = seed ?? useId();

  const { path, rot } = useMemo(() => {
    if (!size) return { path: '', rot: 0 };
    const r = rngFrom(id);
    return {
      path: roughEllipsePath(size.w + pad * 2, size.h + pad * 2, r),
      rot: -3 + r() * 6,
    };
  }, [size, pad, id]);

  const w = size ? size.w + pad * 2 : 0;
  const h = size ? size.h + pad * 2 : 0;

  return (
    <span ref={ref} className={cx('relative inline-block', className)}>
      {size && (
        <svg
          aria-hidden="true"
          width={w}
          height={h}
          className="absolute overflow-visible"
          style={{ left: -pad, top: -pad, opacity }}
        >
          <path
            d={path}
            filter={`url(#${crayonFilterId(id)})`}
            className={STROKE_CLASS[color]}
            strokeWidth={thickness}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={path}
            filter={`url(#${crayonFilterId(id + '~')})`}
            className={STROKE_CLASS[color]}
            strokeWidth={thickness * 0.7}
            strokeLinecap="round"
            fill="none"
            opacity={0.35}
            transform={`rotate(${rot} ${w / 2} ${h / 2})`}
          />
        </svg>
      )}
      {children}
    </span>
  );
}
