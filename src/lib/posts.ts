/**
 * 文章数据层：内容来自 GitHub Issues（沿用旧站 mengqiuleo.github.io 的读取方式，
 * 见 src/utils/github.ts），页面由 paper-blog 提供。
 *
 * 原版 paper-blog 在构建期用 import.meta.glob 读 content/posts/*.md；
 * 现改为运行时拉取 issues —— 组件通过 usePosts() 消费，模块级缓存保证
 * 多个页面共享同一次请求。
 *
 * issue → 文章的映射：
 *   slug     = issue number（路由 /blog/:number，与旧站一致）
 *   date     = created_at → 'YYYY-MM-DD'（github.ts 已格式化）
 *   tags     = 全部 labels（没有 label 时显示「随笔」）
 *   content  = issue body（Markdown）
 */

import { useEffect, useState } from 'react';
import github, { type Issue } from '../utils/github';

export interface Post {
  /** issue number 的字符串形式 */
  slug: string;
  number: number;
  title: string;
  /** ISO 'YYYY-MM-DD'，排序用字符串比较（字典序 = 时间序） */
  date: string;
  summary: string;
  /** issue 的全部 labels（没有 label 时兜底一个「随笔」） */
  tags: string[];
  content: string;
  /** issue 的 GitHub 页面 */
  url: string;
}

/** '2026-12-08' → '2026.12.08'（Caveat 日期行的格式） */
export function fmtDate(iso: string): string {
  return iso.replaceAll('-', '.');
}

function toPost(issue: Issue): Post {
  return {
    slug: String(issue.number),
    number: issue.number,
    title: issue.title,
    date: issue.date,
    summary: '',
    tags: issue.labels.length ? issue.labels.map((l) => l.name) : ['随笔'],
    content: issue.body ?? '',
    url: issue.html_url,
  };
}

// ---- 模块级缓存：所有 usePosts 共享一次请求 ----
let cache: Post[] | null = null;
let inflight: Promise<Post[]> | null = null;

export function fetchPosts(): Promise<Post[]> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = github
      .listIssues()
      .then((issues) => {
        const posts = issues
          .map(toPost)
          .filter((p) => p.title)
          .sort((a, b) => (a.date < b.date ? 1 : -1));
        cache = posts;
        return posts;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export interface PostsState {
  posts: Post[];
  loading: boolean;
  failed: boolean;
}

export function usePosts(): PostsState {
  const [state, setState] = useState<PostsState>({
    posts: [],
    loading: true,
    failed: false,
  });

  useEffect(() => {
    let alive = true;
    fetchPosts()
      .then((posts) => alive && setState({ posts, loading: false, failed: false }))
      .catch(() => alive && setState({ posts: [], loading: false, failed: true }));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}

export function findPost(posts: Post[], slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
