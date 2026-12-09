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
  ];

  return [
    ...routes.map((route) => ({ url: `${siteConfig.url}${route}` })),
    ...getSitemapEntries().map(({ href, date }) => ({
      url: `${siteConfig.url}${href}`,
      lastModified: date,
    })),
  ];
}
