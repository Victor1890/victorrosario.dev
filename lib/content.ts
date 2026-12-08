import { readdirSync, readFileSync } from "fs";
import path from "path";
import matter from "gray-matter";
import readTime from "reading-time";
import { serialize } from "next-mdx-remote/serialize";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { FrontMatter, Post, TableOfContents } from "./types";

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

type Folder = "blogs" | "projects" | "pages";

const dir = (folder: Folder) => path.join(process.cwd(), "content", folder);

function read(folder: Folder, slug: string) {
  const { content, data } = matter(
    readFileSync(path.join(dir(folder), `${slug}.mdx`)),
  );
  const meta = {
    keywords: "",
    date: "",
    image: "",
    ...data,
    slug,
    readingTime: readTime(content),
  } as unknown as FrontMatter;
  return { meta, content };
}

export function getSlugs(folder: Folder): string[] {
  return readdirSync(dir(folder))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .filter((slug) => (read(folder, slug).meta as any).published);
}

/* Newest first; projects keep their hand-picked `order`. */
export function getAllMeta(folder: Folder): FrontMatter[] {
  return getSlugs(folder)
    .map((slug) => read(folder, slug).meta)
    .sort(
      (a, b) =>
        (a.order ?? 0) - (b.order ?? 0) || b.date.localeCompare(a.date),
    );
}

function getTableOfContents(markdown: string): TableOfContents[] {
  const headings =
    markdown.replace(/```[\s\S]*?```/g, "").match(/^#{2,6} .+$/gm) ?? [];
  const seen = new Map<string, number>();

  return headings.map((line) => {
    const heading = line.replace(/^#+ /, "").replace(/[*`]/g, "").trim();
    const count = seen.get(heading) ?? 0;
    seen.set(heading, count + 1);
    return {
      level: line.indexOf(" ") - 2,
      id: count ? `${heading}-${count}` : heading,
      heading,
    };
  });
}

export async function getPost(folder: Folder, slug: string): Promise<Post> {
  const { meta, content } = read(folder, slug);
  const source = await serialize(content, {
    // Content is plain Markdown: braces and angle brackets stay literal.
    mdxOptions: { format: "md", rehypePlugins },
  });
  return { ...meta, source, tableOfContents: getTableOfContents(content) };
}
