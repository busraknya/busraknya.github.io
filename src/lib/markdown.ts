import type { Root, Element, ElementContent } from "hast";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

export type Heading = { id: string; text: string; depth: 2 | 3 };

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

function collectHeadings(sink: Heading[]) {
  return () => (tree: Root) => {
    const walk = (nodes: Root["children"]) => {
      for (const node of nodes) {
        if (node.type !== "element") continue;
        if (node.tagName === "h2" || node.tagName === "h3") {
          sink.push({
            id: String(node.properties?.id ?? ""),
            text: node.children.map(textOf).join(""),
            depth: node.tagName === "h2" ? 2 : 3,
          });
        }
        walk(node.children);
      }
    };
    walk(tree.children);
  };
}

// Raw HTML inside Markdown is dropped on purpose: only Markdown syntax is rendered.
export async function renderMarkdown(source: string): Promise<{ html: string; headings: Heading[] }> {
  const headings: Heading[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(collectHeadings(headings))
    .use(rehypePrettyCode, { theme: { light: "min-light", dark: "min-dark" }, keepBackground: false })
    .use(rehypeStringify)
    .process(source);
  return { html: String(file), headings };
}
