import { useMemo } from "react";
import { Page } from "../components/layout/Page";
import { PencilLine } from "../components/layout/PencilLine";
import { PostListItem } from "../components/post/PostListItem";
import { usePosts, type Post } from "../lib/posts";
import { tiltOf } from "../lib/hash";

/**
 * 文章列表页（DESIGN.md §8.2）。
 * 按年分组（用户定稿 2026-12-19）：年份手写标题 → 当年文章竖排，新 → 旧。
 * 文章数据来自 GitHub issues（usePosts，详见 lib/posts.ts）。
 * 装饰：仅列表第一条的分类被手绘圈圈住(1)，年份标题不加蜡笔（保持安静）。
 */
export function Blog() {
  const { posts, loading, failed } = usePosts();

  const groups = useMemo(() => {
    const out: Array<{ year: string; posts: Post[] }> = [];
    for (const p of posts) {
      const year = p.date.slice(0, 4);
      const last = out[out.length - 1];
      if (last && last.year === year) last.posts.push(p);
      else out.push({ year, posts: [p] });
    }
    return out; // posts 本身新→旧，年份天然降序
  }, [posts]);

  // §8.2 全页仅 1 个分类被圈：整体第一条
  let firstCircled = true;

  return (
    <Page>
      {/* 标题行 + 右上角斜放小注（§8.2：+1.2deg） */}
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <h1
          className="font-hand-en text-4xl leading-tight tracking-[0.02em] text-ink md:text-5xl"
          style={{ transform: `rotate(${tiltOf("My Notes")}deg)` }}
        >
          My Notes
        </h1>
        <p
          className="mt-2 font-hand text-lg text-pencil md:text-xl"
          style={{ transform: "rotate(1.2deg)" }}
        >
          #@%&/***... 一些胡说八道的东西～
        </p>
      </div>

      {loading && (
        <p
          className="mt-10 font-note text-xl text-pencil"
          aria-hidden="true"
        >
          …正在翻开笔记本
        </p>
      )}

      {failed && (
        <p
          className="mt-10 font-hand text-xl text-pencil"
          style={{ transform: "rotate(-0.8deg)" }}
        >
          这页粘住了，拉不下来。
          <a
            href="https://github.com/mengqiuleo/mengqiuleo.github.io/issues"
            target="_blank"
            rel="noreferrer"
            className="mx-1 text-ink-mid underline decoration-pencil/60 underline-offset-4 hover:decoration-ink"
          >
            直接去 GitHub 看 ↗
          </a>
        </p>
      )}

      {/* 按年分组，新 → 旧 */}
      <div className="mt-10 space-y-14">
        {groups.map((g) => (
          <section key={g.year} aria-label={`${g.year} 年的文章`}>
            {/* 年份：Schoolbell 手写大字，微旋转，铅笔灰——不加蜡笔装饰 */}
            <h2
              className="w-fit font-hand-en text-2xl leading-none text-pencil md:text-3xl"
              style={{ transform: `rotate(${tiltOf("year-" + g.year)}deg)` }}
            >
              {g.year}
            </h2>
            <PencilLine className="mt-2 w-24 opacity-70" />

            {/* 当年文章：铅笔线分隔，竖排 */}
            <div className="mt-1">
              {g.posts.map((post, i) => {
                const circle = firstCircled;
                firstCircled = false;
                return (
                  <div key={post.slug}>
                    {i > 0 && <PencilLine className="opacity-70" />}
                    <PostListItem
                      post={post}
                      circleCategory={circle}
                      hideYear
                    />
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
}
