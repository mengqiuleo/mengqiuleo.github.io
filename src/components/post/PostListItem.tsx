import { Link } from 'react-router-dom';
import { CrayonUnderline } from '../doodles/CrayonUnderline';
import { CrayonCircle } from '../doodles/CrayonCircle';
import { fmtDate, type Post } from '../../lib/posts';

interface Props {
  post: Post;
  /** §8.2：全页仅 1~2 个分类被圈住（列表页给第一篇圈，首页不圈） */
  circleCategory?: boolean;
  /** 年份组内不重复显示年份，日期只显示 MM.DD（列表页按年分组时用） */
  hideYear?: boolean;
}

/**
 * 文章条目（§8.2）：日期/标签 → 标题（hover 出蜡笔下划线）→ 一行摘要 → 右侧箭头。
 * 标签来自 issue 的全部 labels，循环遍历展示，' · ' 分隔。
 * 无卡片、无边框、不旋转（§5.3 纪律：标题也不转，留给大标题转）。
 */
export function PostListItem({ post, circleCategory, hideYear }: Props) {
  const tags = (
    <>
      {post.tags.map((t, i) => (
        <span key={t}>
          {i > 0 && <span className="mx-1" aria-hidden="true">·</span>}
          {t}
        </span>
      ))}
    </>
  );

  const category = circleCategory ? (
    <CrayonCircle color="crayon" seed={`cat-${post.slug}`} className="align-baseline">
      {tags}
    </CrayonCircle>
  ) : (
    tags
  );

  const date = hideYear ? fmtDate(post.date).slice(5) : fmtDate(post.date);

  return (
    <Link to={`/blog/${post.slug}`} className="group block py-4 md:py-5">
      <div className="flex items-baseline justify-between gap-3">
        {/* 元信息行：Caveat 日期 + 手写标签 */}
        <p className="font-note text-lg leading-none text-pencil md:text-xl">
          {date} · {category}
        </p>
        {/* 右侧箭头：hover 向右蹭 */}
        <span
          aria-hidden="true"
          className="font-note text-xl text-pencil transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
        >
          →
        </span>
      </div>

      {/* 标题：沐瑶体，hover 出蜡笔下划线（宽度常驻，不跳版） */}
      <span className="relative inline-block">
        <h2 className="font-hand text-xl leading-snug text-ink md:text-2xl">{post.title}</h2>
        <CrayonUnderline
          color="crayon"
          height={8}
          thickness={3.5}
          className="-mt-0.5 w-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          seed={`hover-${post.slug}`}
        />
      </span>

      {/* 摘要：可选（用户定稿 2026-12-19：大部分文章不写摘要） */}
      {post.summary && (
        <p className="mt-1.5 text-sm leading-relaxed text-ink-mid md:text-[15px]">
          {post.summary}
        </p>
      )}
    </Link>
  );
}
