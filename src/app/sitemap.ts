import type { MetadataRoute } from "next";
import siteConfig from "@content/siteConfig";
import { listEntries } from "@lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/blogs",
    "/stats",
    "/utilities",
    "/privacy",
    ...listEntries("blog").map((post) => post.href),
    ...listEntries("project").map((project) => project.href),
  ];

  return routes.map((route) => ({ url: `${siteConfig.url}${route}` }));
}
