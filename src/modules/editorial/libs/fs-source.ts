import { readdirSync, readFileSync } from "fs";
import path from "path";
import matter from "gray-matter";
import { contentConfig } from "../constants/contentConfig.ts";
import type { ContentSource } from "./core";

export const fsSource: ContentSource = (kind) => {
  const { folder } = contentConfig[kind];
  const dir = path.join(process.cwd(), "src", "content", folder);

  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((name) => {
      const file = path.join("src", "content", folder, name);
      const slug = name.replace(/\.mdx$/, "");
      try {
        const { content, data } = matter(readFileSync(path.join(dir, name)));
        return { slug, file, frontmatter: data, markdown: content };
      } catch (error) {
        throw new Error(`${file}: ${(error as Error).message}`);
      }
    });
};
