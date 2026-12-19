import { hashString } from './hash';

/**
 * TOC 数据层（DESIGN.md §10）。
 * 从 markdown 源提取 h2/h3 —— 与 MarkdownRenderer 里的渲染保持同一套
 * slug/文本清洗规则，保证 TOC 链接和正文标题 id 严格一致。
 */

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/** 与 MarkdownRenderer.MdHeading 共用：slug 保留中文、去尾部标点 */
export function slugify(t: string): string {
  const s = t
    .trim()
    .replace(/[!！?？.。,，:：、~～]+$/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 48);
  return s || `h-${hashString(t)}`;
}

/** 去掉行内标记，取纯文本（和 toText(渲染后的 children) 对齐） */
function inlineText(s: string): string {
  return s
    .replace(/(\*\*|\*|==|~~|`)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .trim();
}

/** 逐行扫描，跳过 ``` 围栏内部；只收 h2/h3 */
export function extractToc(content: string): TocItem[] {
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of content.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(##|###)\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const raw = m[2];
    const text = inlineText(raw);
    if (!text) continue;
    items.push({ id: slugify(text), text, level });
  }
  return items;
}
