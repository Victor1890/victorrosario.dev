import { readdirSync, readFileSync } from "fs";
import path from "path";
import matter from "gray-matter";
import type { ContentSource, Kind } from "./core";

const folders: Record<Kind, string> = {
  blog: "blogs",
  project: "projects",
  page: "pages",
};

export const fsSource: ContentSource = (kind) => {
  const dir = path.join(process.cwd(), "src", "content", folders[kind]);

  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((name) => {
      const file = path.join("src", "content", folders[kind], name);
      const slug = name.replace(/\.mdx$/, "");
      try {
        const { content, data } = matter(readFileSync(path.join(dir, name)));
        return { slug, file, frontmatter: data, markdown: content };
      } catch (error) {
        throw new Error(`${file}: ${(error as Error).message}`);
      }
    });
};
