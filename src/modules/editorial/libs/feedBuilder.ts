import RSS from "rss";
import pageMeta from "@/content/meta";
import siteConfig from "@/content/siteConfig";
import type { Post } from "./core";

export function buildFeed(posts: Post[]): string {
  const { url, person } = siteConfig;
  const feed = new RSS({
    title: person.name,
    description: pageMeta.blogs.description,
    site_url: url,
    feed_url: `${url}/feed.xml`,
    language: "en",
    pubDate: new Date(),
    copyright: `All rights reserved ${new Date().getFullYear()}, ${person.name}`,
  });

  posts.forEach((post) =>
    feed.item({
      title: post.title,
      url: `${url}${post.href}`,
      date: post.date,
      description: post.excerpt,
    }),
  );

  return feed.xml({ indent: true });
}
