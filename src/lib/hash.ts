/**
 * 稳定伪随机：同一字符串在任何设备、任何刷新上都得到同一个值。
 * DESIGN.md §3.4 / §11.3：标题微旋转、贴纸图片旋转等"随机但稳定"的装饰全靠它。
 */

/** §3.4 固定旋转档位（-2° ~ 2°），避免像排队一样全部同角度 */
export const TILT_DEGS = [-1.8, -1.2, -0.7, -0.3, 0, 0.4, 1.0, 1.5] as const;

export function hashString(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

/** 从固定档位里取一个微旋转角度（单位 deg），同输入永远同输出 */
export function tiltOf(s: string): number {
  return TILT_DEGS[hashString(s) % TILT_DEGS.length];
}
