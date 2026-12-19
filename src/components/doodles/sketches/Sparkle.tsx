/**
 * 手绘四角星（§8.4 关于页标题左上的涂鸦小组）。
 * 两道交叉微曲线，像随手点的星号；每颗星由种子决定微旋转，多颗星不重样。
 */
import { rngFrom } from '../../../lib/rough';
import { hashString } from '../../../lib/hash';

export function Sparkle({
  seed,
  className,
  size = 20,
}: {
  seed: string;
  className?: string;
  size?: number;
}) {
  const r = rngFrom(seed);
  const rot = -20 + r() * 40;
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <g className="stroke-pencil" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M 10 2.5 C 9.4 6 10.6 14 10 17.5" />
        <path d="M 2.5 10 C 6 9.4 14 10.6 17.5 10" />
      </g>
    </svg>
  );
}

/** 涂鸦小组：一颗心 + 两颗星，§8.4 标题左上角，算 1 处装饰 */
export function DoodleGroup({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Heart size={18} />
      <Sparkle seed={`sp-${hashString('about-1')}`} size={16} className="mt-1" />
      <Sparkle seed={`sp-${hashString('about-2')}`} size={13} className="-ml-4 mt-0.5" />
    </div>
  );
}

/** 手绘轮廓小心形（和页脚同款） */
export function Heart({ className, size = 14 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 14 13"
      width={size}
      height={(size / 14) * 13}
      aria-hidden="true"
      className={className}
      style={{ transform: 'rotate(-6deg)' }}
    >
      <path
        d="M7 11.6 C 4 9.2 1 7 1 4.2 C 1 2.4 2.4 1.2 4 1.2 C 5.2 1.2 6.4 2.1 7 3.3 C 7.6 2.1 8.9 1.1 10.1 1.2 C 11.6 1.3 13 2.4 13 4.3 C 13 7.1 10 9.3 7 11.6 Z"
        className="stroke-pencil"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
