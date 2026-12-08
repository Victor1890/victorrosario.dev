import RSS from "rss";
import siteConfig from "@content/siteConfig";
import pageMeta from "@content/meta";
import { getAllMeta } from "@lib/content";

export const dynamic = "force-static";

export function GET() {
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

  getAllMeta("blogs").forEach((post) =>
    feed.item({
      title: post.title,
      url: `${url}/blogs/${post.slug}`,
      date: post.date,
      description: post.excerpt,
    }),
  );

  return new Response(feed.xml({ indent: true }), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
