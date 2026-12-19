import type { ReactNode } from "react";

/**
 * DESIGN.md §7.2 四页共用的 760px 窄列骨架。
 * §7.1 尺寸：桌面 max-w 760px / 左右 24px / 上下 100px；移动 100% / 20px / 64px。
 * 大面积留白 = 两侧空白来自视口，不来自内边距。
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-(--content-max) px-5 pt-6 pb-16 md:px-6 md:pt-8 md:pb-25">
      {children}
    </main>
  );
}
