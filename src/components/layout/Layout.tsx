import { Outlet } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';

/**
 * §7.2 四页共用骨架：导航 + 内容 + 页脚。
 * flex 列 + min-h-dvh：内容不足一屏时页脚也钉在视口底部，不会浮在半中间
 * （用户定稿 2026-12-19）。
 * 根元素承载 .paper-bg（§4.2）：背景随文档滚动，纸和字同一平面一起动。
 */
export function Layout() {
  return (
    <div className="paper-bg flex min-h-dvh flex-col">
      <Nav />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
