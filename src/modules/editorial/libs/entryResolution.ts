import type { createContent, Kind } from "./core";

type Routed = Exclude<Kind, "page">;

/* What a `[slug]` route needs to know about the entries behind it. */
export function createEntryResolution(
  content: ReturnType<typeof createContent>,
  siteName: string,
) {
  return {
    staticParams: (kind: Routed) =>
      content.list(kind).map(({ slug }) => ({ slug })),

    /* Throws when the slug is unknown or still a draft. */
    pageData(kind: Routed, slug: string) {
      const entry = content.get(kind, slug);

      return {
        data: {
          title: `${entry.title} - ${siteName}`,
          description: entry.excerpt,
          image: entry.image,
          keywords: entry.keywords,
        },
        path: entry.href,
      };
    },
  };
}
