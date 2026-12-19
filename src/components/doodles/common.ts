import type { ReactNode } from 'react';

/** §5.2 统一 Props 约定 */
export interface DoodleProps {
  /** 三档灰（§2.2），默认 crayon */
  color?: 'ink' | 'crayon' | 'pencil';
  /** 缺省用 useId() 派生：同一实例形状稳定，不同实例各不相同 */
  seed?: string;
  className?: string;
}

/** 包裹类组件（圈/高亮/删除线）额外需要 children */
export interface WrapProps extends DoodleProps {
  children: ReactNode;
}

export const STROKE_CLASS = {
  ink: 'stroke-ink',
  crayon: 'stroke-crayon',
  pencil: 'stroke-pencil',
} as const;

export function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
