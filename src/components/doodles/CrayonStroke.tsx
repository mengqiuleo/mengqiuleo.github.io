import { useId, useMemo } from 'react';
import { crayonFilterId } from './CrayonFilters';
import { cx, STROKE_CLASS, type DoodleProps } from './common';
import {
  crossPath,
  flickPath,
  loopsPath,
  rngFrom,
  spiralPath,
  wavyPath,
  zigzagPath,
} from '../../lib/rough';

interface Props extends DoodleProps {
  /**
   * wave 波浪线 | spiral 螺旋 | flick 随手一笔
   * | zig 锯齿 | loops 连环圈 | cross 叉叉
   */
  variant?: 'wave' | 'spiral' | 'flick' | 'zig' | 'loops' | 'cross';
  width?: number;
  height?: number;
  thickness?: number;
}

const DEFAULT_SIZE = {
  wave: { width: 220, height: 44, thickness: 5 },
  spiral: { width: 72, height: 72, thickness: 4 },
  flick: { width: 110, height: 34, thickness: 6 },
  zig: { width: 200, height: 40, thickness: 4.5 },
  loops: { width: 180, height: 44, thickness: 4.5 },
  cross: { width: 44, height: 44, thickness: 4.5 },
} as const;

/**
 * 自由笔触（DESIGN.md §5.2）：纯装饰，按需使用。
 * 固定尺寸（无需测量），全部走双层叠涂。
 */
export function CrayonStroke({
  variant = 'wave',
  color = 'crayon',
  seed,
  className,
  width,
  height,
  thickness,
}: Props) {
  const id = seed ?? useId();
  const w = width ?? DEFAULT_SIZE[variant].width;
  const h = height ?? DEFAULT_SIZE[variant].height;
  const t = thickness ?? DEFAULT_SIZE[variant].thickness;

  const path = useMemo(() => {
    const r = rngFrom(id);
    switch (variant) {
      case 'spiral':
        return spiralPath(w, h, r);
      case 'flick':
        return flickPath(w, h, r);
      case 'zig':
        return zigzagPath(w, h, r);
      case 'loops':
        return loopsPath(w, h, r);
      case 'cross':
        return crossPath(w, h, r);
      default:
        return wavyPath(w, h, r);
    }
  }, [variant, w, h, id]);

  return (
    <svg aria-hidden="true" width={w} height={h} className={cx('block overflow-visible', className)}>
      <path
        d={path}
        filter={`url(#${crayonFilterId(id)})`}
        className={STROKE_CLASS[color]}
        strokeWidth={t}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={path}
        filter={`url(#${crayonFilterId(id + '~')})`}
        className={STROKE_CLASS[color]}
        strokeWidth={t * 0.75}
        strokeLinecap="round"
        fill="none"
        opacity={0.4}
        transform="translate(1,-1)"
      />
    </svg>
  );
}
