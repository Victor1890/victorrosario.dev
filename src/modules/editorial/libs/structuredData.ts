type Entry = {
  title: string;
  description: string;
  image: string;
  href: string;
  date: string;
};

const sections = {
  blog: { name: "Blog", path: "/blogs" },
  project: { name: "Projects", path: "/projects" },
};

/* The schema.org objects for one post or project. */
export function structuredData(
  kind: keyof typeof sections,
  entry: Entry,
  site: { url: string; author: string },
): Record<string, unknown>[] {
  const url = site.url + entry.href;
  const trail = [
    ["Home", site.url],
    [sections[kind].name, site.url + sections[kind].path],
    [entry.title, url],
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
  if (kind !== "blog") return [breadcrumb];

  return [
    breadcrumb,
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: entry.title,
      description: entry.description,
      image: new URL(entry.image, site.url).href,
      datePublished: entry.date,
      url,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: site.author, url: site.url },
    },
  ];
}
