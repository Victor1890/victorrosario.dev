import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import MDXComponents from "@/shared/components/MDXComponents";

const rehypePlugins = [
  rehypeSlug,
  [rehypeAutolinkHeadings, { behaviour: "wrap" }],
  [
    rehypePrettyCode,
    {
      theme: { dark: "github-dark", light: "github-light" },
      onVisitLine(node: any) {
        if (node.children.length === 0) {
          node.children = [{ type: "text", value: " " }];
        }
      },
      onVisitHighlightedLine(node: any) {
        node.properties.className.push("highlighted");
      },
      onVisitHighlightedWord(node: any) {
        node.properties.className = ["word"];
      },
    },
  ],
] as any;

// Content is plain Markdown: braces and angle brackets stay literal.
const mdxOptions = { format: "md" as const, rehypePlugins };

export const renderMarkdown = (markdown: string) => (
  <MDXRemote
    source={markdown}
    components={MDXComponents}
    options={{ mdxOptions }}
  />
);
