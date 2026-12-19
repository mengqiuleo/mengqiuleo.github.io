import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { findPost, usePosts } from "../../lib/posts";

/**
 * a11y：document.title 随路由变化（屏幕阅读器标签页切换/历史记录可辨识）。
 * 文章页 = 文章标题 | Xiaoy's World；其余页 = 页面名 | Xiaoy's World。
 * 文章数据来自 issues（异步），posts 到位后标题会再更新一次。
 */
export function DocumentTitle() {
  const { pathname } = useLocation();
  const { posts } = usePosts();

  useEffect(() => {
    const slug = /^\/blog\/([^/]+)/.exec(pathname)?.[1];
    const post = slug ? findPost(posts, slug) : undefined;
    const page =
      post?.title ??
      (pathname.startsWith("/blog")
        ? "blog"
        : pathname === "/about"
          ? "about"
          : "home");
    document.title = `${page} · Xiaoy's World`;
  }, [pathname, posts]);

  return null;
}
