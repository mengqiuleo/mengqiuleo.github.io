import { useMemo } from 'react';
import { useElementSize } from '../doodles/useElementSize';
import { rngFrom, roughLinePath } from '../../lib/rough';

/**
 * DESIGN.md §6 折痕线：导航下、页脚上的区域分隔。
 * 1.2px 手绘微歪线，--crease 色 —— 细到不需要蜡笔滤镜，歪度来自路径本身。
 * 固定种子：全站每条区域分隔线形状一致（视觉语言统一）。
 */
export function PencilLine({ className }: { className?: string }) {
  const [ref, size] = useElementSize<HTMLDivElement>();
  const d = useMemo(() => (size ? roughLinePath(size.w, 1.5, rngFrom('page-line')) : ''), [size]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {size && (
        <svg width={size.w} height={3} className="block overflow-visible">
          <path
            d={d}
            className="stroke-crease"
            strokeWidth={1.2}
            strokeLinecap="round"
            fill="none"
            opacity={0.6}
          />
        </svg>
      )}
    </div>
  );
}
