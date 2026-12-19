import type { ReactNode } from 'react';

/**
 * 文章详情页布局（DESIGN.md §10.1）：
 * - <1280px：和 Page 相同的 760px 窄列，TOC 不出现（移动端走抽屉）
 * - ≥1280px：正文列**与其他页一样真正居中**（760px），TOC 用绝对定位放进
 *   右侧留白区（50% + 396px 处起，宽 200px），内层 sticky 跟随滚动。
 *   —— 文章不再因 TOC 而左偏，TOC 反而更靠右沉进留白（用户定稿 2026-12-19）。
 */
export function PostLayout({ children, toc }: { children: ReactNode; toc?: ReactNode }) {
  return (
    <main className="relative mx-auto w-full max-w-(--content-max) px-5 pt-6 pb-16 md:px-6 md:pt-8 md:pb-25 xl:max-w-none xl:px-0">
      {/* 正文列：≥1280px 时居中 760px（与 Page 同款） */}
      <div className="xl:mx-auto xl:w-(--content-max) xl:px-6">{children}</div>

      {/* TOC 容器：纵贯 main 全高（sticky 需要全高滚动轨道），钉在正文列右侧留白 */}
      {toc && (
        <div className="absolute inset-y-0 left-[calc(50%+396px)] hidden w-50 xl:block">
          {toc}
        </div>
      )}
    </main>
  );
}
