import type { MetadataRoute } from "next";
import siteConfig from "@content/siteConfig";
import { getSlugs } from "@lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/blogs",
    "/stats",
    "/utilities",
    "/privacy",
    ...getSlugs("blogs").map((slug) => `/blogs/${slug}`),
    ...getSlugs("projects").map((slug) => `/projects/${slug}`),
  ];

  return routes.map((route) => ({ url: `${siteConfig.url}${route}` }));
}
