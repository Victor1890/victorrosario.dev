import { writeFileSync } from "fs";
import siteConfig from "@content/siteConfig";
import { getSlugs } from "./content";

export default function generate() {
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

  const urls = routes
    .map((route) => `  <url><loc>${siteConfig.url}${route}</loc></url>`)
    .join("\n");

  writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}
