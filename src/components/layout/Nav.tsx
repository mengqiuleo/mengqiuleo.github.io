import { Link, useLocation } from "react-router-dom";
import { CrayonUnderline } from "../doodles/CrayonUnderline";
import { PencilLine } from "./PencilLine";
import { tiltOf } from "../../lib/hash";

const ITEMS = [
  { to: "/", label: "HOME" },
  { to: "/blog", label: "BLOG" },
  { to: "/about", label: "ABOUT" },
];

/** §3.4 基线错位档位：+0 / -1 / +1 px，导航项不排队 */
const NUDGE = [0, -1, 1];

/**
 * DESIGN.md §7.2 导航：透明、无背景、无圆角、无阴影。
 * 左 logo 手写体微旋转 -1deg；右 HOME/BLOG/ABOUT（Schoolbell 大写），
 * 激活项下加 CrayonUnderline；下方一根全宽折痕线。
 * 文章详情页（/blog/:slug）BLOG 保持激活。
 * 不吸顶、不隐藏（用户定稿 2026-12-19：导航随页面自然滚走最丝滑、最不突兀）。
 */
export function Nav() {
  const { pathname } = useLocation();
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header>
      {/* 760px 居中：所有页面正文列（含文章详情）都真正居中，logo 恒对齐正文左缘
          （用户定稿 2026-12-19：文章页 TOC 移入右侧留白后，正文不再左偏，
          导航无需加宽）。 */}
      <div className="mx-auto flex h-16 w-full max-w-(--content-max) items-center justify-between px-5 md:h-(--nav-h) md:px-6">
        <Link
          to="/"
          className="font-hand-en text-2xl text-ink"
          style={{ transform: `rotate(${tiltOf("Xiaoy's World")}deg)` }}
        >
          Xiaoy's World
        </Link>
        <nav aria-label="主导航">
          <ul className="flex items-center gap-5 md:gap-8">
            {ITEMS.map((item, i) => {
              const active = isActive(item.to);
              return (
                <li
                  key={item.to}
                  className="w-fit"
                  style={{ transform: `translateY(${NUDGE[i]}px)` }}
                >
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={
                      "block font-hand-en text-base uppercase tracking-[0.02em] transition-colors md:text-lg " +
                      (active ? "text-ink" : "text-ink-mid hover:text-ink")
                    }
                  >
                    {item.label}
                  </Link>
                  {active && (
                    <CrayonUnderline
                      color="crayon"
                      height={10}
                      thickness={3.5}
                      className="-mt-1"
                      seed={`nav-${item.to}`}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {/* 导航下的全宽折痕线（§7.2：--crease 手绘线，透明度 0.6） */}
      <PencilLine />
    </header>
  );
}
