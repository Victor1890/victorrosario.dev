import RSS from "rss";
import { writeFileSync } from "fs";
import siteConfig from "@content/siteConfig";
import pageMeta from "@content/meta";
import { getAllMeta } from "./content";

export default function getRSS() {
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

  writeFileSync("./public/feed.xml", feed.xml({ indent: true }));
}
