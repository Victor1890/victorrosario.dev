import type { MetadataRoute } from "next";
import siteConfig from "@/content/siteConfig";
import { getSitemapEntries } from "@/modules/editorial/server";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/blogs",
    "/stats",
    "/utilities",
    "/privacy",
    ...getSitemapEntries(),
  ];

  return routes.map((route) => ({ url: `${siteConfig.url}${route}` }));
}
