import { Suspense, lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PostLayout } from '../components/layout/PostLayout';
import { CrayonUnderline } from '../components/doodles/CrayonUnderline';
import { TocDesktop, TocMobile } from '../components/post/Toc';
import { extractToc } from '../lib/toc';
import { findPost, fmtDate, usePosts } from '../lib/posts';
import { tiltOf } from '../lib/hash';

/**
 * M8 性能：unified 渲染管线（remark/rehype + hljs 多语言）约 500KB+，
 * 只有文章页需要——懒加载拆 chunk，首页/列表/关于页不用付这笔钱。
 */
const MarkdownRenderer = lazy(() =>
  import('../components/markdown/MarkdownRenderer').then((m) => ({
    default: m.MarkdownRenderer,
  })),
);

/**
 * 终端风格返回链接（用户定稿 2026-12-19："返回列表"字样太直白，改为 Linux 命令）。
 * $ 用 --crayon，命令用 --pencil，末尾块状光标闪烁（reduced-motion 时静止）。
 */
function CdBlog() {
  return (
    <Link
      to="/blog"
      aria-label="返回文章列表"
      className="group inline-flex items-center gap-2 font-code text-sm text-pencil transition-colors hover:text-ink"
    >
      <span className="text-crayon">$</span>
      <span>cd /blog</span>
      <span
        aria-hidden="true"
        className="cursor-blink inline-block h-[1em] w-[7px] self-center bg-ink-mid/80 group-hover:bg-ink/80"
      />
    </Link>
  );
}

/**
 * 文章详情页（DESIGN.md §8.3 + §9 + §10）。
 * 文章数据来自 GitHub issues（usePosts，详见 lib/posts.ts）；slug 即 issue number。
 * 装饰预算：标题下划线(1) + 正文内 blockquote/高亮按内容 ≤2 处 + TOC 激活小横——到顶。
 * 顶部不放返回按钮，文章读完在结尾放 `$ cd /blog`（用户定稿 2026-12-19）。
 * TOC：≥1280px 右侧留白 sticky（§10.1）；窄屏元信息下 `$ ls` 按钮开抽屉（§10.2）。
 * 目录少于 3 条就不出现（§10 按需）。
 */
export function PostDetail() {
  const { slug } = useParams();
  const { posts, loading } = usePosts();
  const post = findPost(posts, slug ?? '');

  if (loading && !post) {
    return (
      <PostLayout>
        <p className="mt-2 font-hand text-xl text-pencil" style={{ transform: 'rotate(-0.8deg)' }} aria-hidden="true">
          …正在翻开这一页
        </p>
      </PostLayout>
    );
  }

  if (!post) {
    return (
      <PostLayout>
        <p className="mt-2 font-hand text-xl text-pencil" style={{ transform: 'rotate(-0.8deg)' }}>
          这一篇找不到了，可能揉纸的时候被带走了。
        </p>
        <div className="mt-6">
          <CdBlog />
        </div>
      </PostLayout>
    );
  }

  const minutes = Math.max(1, Math.round(post.content.replace(/\s/g, '').length / 400));
  const toc = extractToc(post.content);
  const showToc = toc.length >= 3;

  return (
    <PostLayout toc={showToc ? <TocDesktop items={toc} /> : undefined}>
      {/* 标题：沐瑶体 + 微旋转 + 一条蜡笔下划线（§8.3）；
          不加 mt——顶部留白由 PostLayout 统一给（与其他页对齐） */}
      <h1
        className="max-w-180 font-hand text-3xl leading-snug text-ink md:text-4xl"
        style={{ transform: `rotate(${tiltOf(post.title)}deg)` }}
      >
        {post.title}
      </h1>
      <CrayonUnderline className="mt-1 w-48" color="crayon" seed={`post-${post.slug}`} />

      {/* 元信息：Caveat 日期 · 标签 · 阅读时长 */}
      <p className="mt-4 font-note text-xl text-pencil">
        {fmtDate(post.date)} · {post.tags.join(' · ')} · {minutes} min
      </p>

      {/* 移动端目录入口（§10.2） */}
      {showToc && <TocMobile items={toc} />}

      {/* 正文（Markdown chunk 懒加载；标题/元信息/TOC 即刻可用） */}
      <div className="mt-8">
        <Suspense
          fallback={
            <p className="font-note text-xl text-pencil" aria-hidden="true">
              …正在翻开这一页
            </p>
          }
        >
          <MarkdownRenderer content={post.content} />
        </Suspense>
      </div>

      {/* 结尾：终端风格返回链接（用户定稿 2026-12-19） */}
      <div className="mt-14">
        <CdBlog />
      </div>
    </PostLayout>
  );
}
