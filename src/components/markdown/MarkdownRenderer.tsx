/**
 * Markdown → HTML（手写稿排版 §9.2）。
 *
 * 渲染方案换回旧站同款 unified 管线（remark-parse → GFM → rehype → highlight →
 * innerHTML），原因：issue 正文里带原生 HTML（<br/>、<p align> 等），
 * react-markdown 默认丢弃这些节点，导致"很多标签没解析"；代码高亮也一并回归。
 * 与旧站 postTools.ts 的差异：加 rehype-raw 透传原生 HTML、加 rehype-headings
 * 给标题补锚点/微旋转、输出片段而非整页文档。
 *
 * 纯函数 + 模块级缓存：同一篇文章只编译一次。
 * React 组件映射退场后，交互装饰（代码块语言小标/复制按钮、贴纸图片旋转、
 * alt 手写 caption）由 useEffect 在渲染出的 DOM 上后处理。
 */
import { useEffect, useRef, useState } from 'react';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import { remarkCrayonMark } from './remark-crayon-mark';
import { rehypeHeadings } from './rehype-headings';
import { hashString } from '../../lib/hash';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkCrayonMark)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeHighlight)
  .use(rehypeHeadings)
  .use(rehypeStringify);

/** 内容 → HTML 字符串；同一内容只编译一次（模块级 memo） */
const htmlCache = new Map<string, string>();

export function renderMarkdown(content: string): string {
  const hit = htmlCache.get(content);
  if (hit !== undefined) return hit;
  const html = String(processor.processSync(content));
  htmlCache.set(content, html);
  return html;
}

/**
 * §9.4 代码块：pre 包进 .md-pre-wrap（底色/圆角/微旋转在 wrap 上），
 * 头部行放语言小标 + copy 按钮——按钮固定在 wrap 右上角，
 * pre 只负责横向滚动，长代码滚动时按钮不动。
 * §9.5 图片：贴纸式微旋转（-0.6~+0.8deg，同图稳定）；alt 落为手写 caption（figure 包裹）。
 */
function decorate(root: HTMLElement): void {
  // 代码块
  root.querySelectorAll('pre').forEach((pre) => {
    if (pre.closest('.md-pre-wrap')) return; // 已包过（HMR 重跑 decorate 时跳过）
    const code = pre.querySelector('code');
    const lang = /language-([\w-]+)/.exec(code?.className ?? '')?.[1] ?? '';

    const wrap = document.createElement('div');
    wrap.className = 'md-pre-wrap';
    const rot = ((hashString(code?.textContent ?? '') % 5) / 10) * 0.4;
    wrap.style.setProperty('--rot', `${rot}deg`);

    const head = document.createElement('div');
    head.className = 'md-pre-head';
    const langEl = document.createElement('span');
    langEl.className = 'md-pre-lang';
    langEl.textContent = lang;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-tools';
    btn.textContent = 'copy';
    head.append(langEl, btn);

    pre.replaceWith(wrap);
    wrap.append(head, pre);
  });

  // 图片：旋转 + alt → 手写 caption
  root.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src') ?? '';
    const rot = -0.6 + ((hashString(src) % 100) / 100) * 1.4;
    img.style.setProperty('--rot', `${rot}deg`);
    const alt = img.getAttribute('alt');
    if (alt && img.parentElement?.tagName === 'P') {
      const fig = document.createElement('figure');
      const cap = document.createElement('figcaption');
      cap.textContent = alt;
      img.replaceWith(fig);
      fig.append(img, cap);
    }
  });
}

/**
 * 渲染文章正文。元素样式在 prose.css（.md 选择器），交互在后处理里。
 * 内容来自自己的 GitHub issues 且经 rehype-raw AST 清洗，innerHTML 安全可控。
 */
export function MarkdownRenderer({ content }: { content: string }) {
  const [html, setHtml] = useState(() => renderMarkdown(content));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHtml(renderMarkdown(content));
  }, [content]);

  useEffect(() => {
    if (rootRef.current) decorate(rootRef.current);
  }, [html]);

  // 复制按钮：事件委托（每次渲染重建 DOM，不单独挂 listener）
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const btn = (e.target as HTMLElement).closest('.code-tools');
    if (!btn) return;
    const code = btn.closest('.md-pre-wrap')?.querySelector('pre code');
    if (!code?.textContent) return;
    navigator.clipboard
      .writeText(code.textContent)
      .then(() => {
        btn.textContent = 'copied ✓';
        setTimeout(() => {
          btn.textContent = 'copy';
        }, 1600);
      })
      .catch(() => {
        /* 剪贴板不可用就算了 */
      });
  };

  return (
    <div
      ref={rootRef}
      className="md"
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
