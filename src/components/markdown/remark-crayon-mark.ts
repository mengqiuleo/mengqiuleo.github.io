/**
 * ==重点== 语法 → 带 marked 属性的 <em>（§9.2 非 GFM 自定义语法）。
 *
 * 在最终 mdast 上把文本节点按 ==…== 切开：
 *   '前文 ==词== 后文' → text / emphasis(marked) / text
 * emphasis 带 data.hProperties.marked，remark-rehype 把它转成 <em marked="true">。
 * prose.css 里 .md em[marked='true'] 上灰蜡笔高亮；未配对的 == 原样保留。
 */
export function remarkCrayonMark() {
  return (tree: Node): void => {
    const walk = (node: Node): void => {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i] as TextNode;
        if (child.type === 'text' && child.value.includes('==')) {
          const parts = child.value.split(/==([^=]+)==/g);
          if (parts.length === 1) continue; // 没有配对，原样保留
          const repl: Node[] = [];
          parts.forEach((p, idx) => {
            if (idx % 2 === 1) {
              repl.push({
                type: 'emphasis',
                children: [{ type: 'text', value: p }],
                data: { hProperties: { marked: 'true' } },
              } as unknown as Node);
            } else if (p) {
              repl.push({ type: 'text', value: p } as unknown as Node);
            }
          });
          node.children.splice(i, 1, ...repl);
          i += repl.length - 1;
        } else {
          walk(child);
        }
      }
    };
    walk(tree);
  };
}

/* 只用到 mdast 的极小子集，最小类型声明（避免引入 @types/mdast） */
interface Node {
  type?: string;
  value?: string;
  children?: Node[];
  data?: { hProperties?: Record<string, string> };
}
interface TextNode extends Node {
  type: 'text';
  value: string;
}
