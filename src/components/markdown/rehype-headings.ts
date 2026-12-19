/**
 * rehype-headings：给 h2/h3 补 id + 微旋转 + 重点标记（§9.2）。
 *
 * innerHTML 渲染方案下标题不再经过 React，所以：
 *  - id：TOC 跳转锚点，slug 规则与 lib/toc.ts 的 slugify 严格一致；
 *  - style：微旋转角，用与页面其他装饰同源的 tiltOf（稳定伪随机）；
 *  - marked：以 !/！ 结尾的重点标题，prose.css 按 [marked] 画蜡笔下划线。
 *
 * 标题原文里的行内标记（`code`、**粗体**等）取纯文本时剥掉，
 * 与 lib/toc.ts 的 inlineText 规则对齐，保证 TOC 与锚点 id 一致。
 */
import { tiltOf } from '../../lib/hash';
import { slugify } from '../../lib/toc';

/** hast 元素 → 纯文本（只取 text 节点，够标题用了） */
function hastToText(node: HastNode): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(hastToText).join('');
}

/** 与 lib/toc.ts inlineText 同规则：剥行内标记，留链接文字 */
function inlinePlain(s: string): string {
  return s
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|\*|~~)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .trim();
}

interface HastNode {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/** 深度优先找最后一个 text 节点（剥尾部 !/！ 用） */
function lastTextNode(node: HastNode): HastNode | null {
  const kids = node.children ?? [];
  for (let i = kids.length - 1; i >= 0; i--) {
    const found = lastTextNode(kids[i]);
    if (found) return found;
  }
  return node.type === 'text' ? node : null;
}

export function rehypeHeadings() {
  return (tree: HastNode): void => {
    const visit = (node: HastNode): void => {
      if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3')) {
        const text = inlinePlain(hastToText(node));
        const emphasized = /[!！]\s*$/.test(text);
        const shown = emphasized ? text.replace(/[!！]\s*$/, '') : text;
        const props: Record<string, unknown> = {
          ...node.properties,
          id: slugify(shown),
          style: `transform: rotate(${tiltOf(shown)}deg); transform-origin: left center;`,
        };
        if (emphasized) {
          props['data-marked'] = 'true';
          // 显示文本剥掉尾部 !/！（与原 React 版 MdHeading 行为一致）
          const last = lastTextNode(node);
          if (last?.value) last.value = last.value.replace(/[!！]\s*$/, '');
        }
        node.properties = props;
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}
