import { Page } from "../components/layout/Page";
import { PencilLine } from "../components/layout/PencilLine";
import { PostListItem } from "../components/post/PostListItem";
import { CrayonUnderline } from "../components/doodles/CrayonUnderline";
import { CrayonStrike } from "../components/doodles/CrayonStrike";
import { CrayonHighlight } from "../components/doodles/CrayonHighlight";
import { Avatar, GithubMark } from "../components/doodles/sketches/Avatar";
import { usePosts } from "../lib/posts";
import { tiltOf } from "../lib/hash";

/** GitHub 主页（换成你自己的） */
const GITHUB_URL = "https://github.com/mengqiuleo";

/**
 * 首页（DESIGN.md §8.1）。
 * Hero：左标题/自我介绍（含蜡笔涂改）/GitHub/座右铭，右头像（贴纸式）。
 * 装饰预算：自我介绍删除线(1) + 座右铭高亮(1) + RECENT NOTES 下划线(1) = 3 处，到顶（§5.3 ≤3）。
 * 文案是用户自己的话，只做排版与涂改处理（用户定稿 2026-12-19）。
 */
export function Home() {
  const { posts, loading } = usePosts();
  const recent = posts.slice(0, 3);

  return (
    <Page>
      {/* Hero：文字左，头像右 */}
      <div className="flex items-start justify-between gap-8">
        <div className="min-w-0 flex-1">
          <h1
            className="font-hand-en text-5xl leading-tight tracking-[0.02em] text-ink md:text-6xl"
            style={{ transform: `rotate(${tiltOf("Hello, I'm xiaoy.")}deg)` }}
          >
            Hello, I'm xiaoy.
          </h1>
          {/* 自我介绍：先写"有若干年工作经验的前端"，蜡笔划掉再写下去——涂改感（用户原话） */}
          <p
            className="mt-4 font-hand text-2xl leading-[1.6] text-ink-mid"
            style={{ transform: "rotate(0.8deg)" }}
          >
            前端出身，现在是<CrayonStrike>有若干年工作经验的前端</CrayonStrike>
            ——我也说不清，AI 时代的职业边界越来越模糊了。
            <br className="hidden md:block" />
            不想被定义，想做什么就去做什么。
          </p>
          {/* GitHub：icon + 手写字（用户定稿 2026-12-19） */}
          <p className="mt-7">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-hand-en text-lg text-ink-mid transition-colors hover:text-ink"
            >
              <GithubMark className="text-xl" />
              <span style={{ transform: "rotate(-1deg)" }}>github</span>
              <span aria-hidden="true">↗</span>
            </a>
          </p>
          {/* 座右铭（用户最喜欢的话）：手写混排 + 灰蜡笔稀疏高亮，反方向微旋与上文错开 */}
          <p
            className="mt-6 font-hand-mixed text-xl text-ink md:text-2xl"
            style={{ transform: "rotate(-0.8deg)" }}
          >
            <CrayonHighlight color="crayon" seed="home-motto">
              自己答自己的，不要东张西望。
            </CrayonHighlight>
          </p>
        </div>

        <Avatar
          src="/imgs/touxiang.jpeg"
          alt="xiaoy 的头像"
          className="w-28 shrink-0 md:w-36"
        />
      </div>

      {/* RECENT NOTES 小标：Caveat + 蜡笔下划线 */}
      <div className="mt-14">
        <p className="w-fit font-note text-2xl text-ink md:text-3xl">
          recent notes
        </p>
        <CrayonUnderline
          className="mt-0.5 w-40"
          color="crayon"
          seed="home-recent"
        />

        {/* 最近 3 篇：条目式，无卡片无边框，铅笔线分隔；摘要可选 */}
        <div className="mt-2">
          {loading ? (
            <p
              className="py-4 font-note text-xl text-pencil"
              aria-hidden="true"
            >
              …正在翻这一页
            </p>
          ) : (
            recent.map((post, i) => (
              <div key={post.slug}>
                {i > 0 && <PencilLine className="opacity-70" />}
                <PostListItem post={post} />
              </div>
            ))
          )}
        </div>
      </div>
    </Page>
  );
}
