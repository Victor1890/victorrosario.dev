import type { Metadata } from "next";
import siteConfig from "../../content/siteConfig.ts";
import type { PageData } from "./types.ts";

/* Next replaces nested objects instead of merging them, so each page gets the full set. */

export const buildMetadata = (
  { title, description, image, keywords, published }: PageData,
  path: string,
): Metadata => {
  const { name } = siteConfig.person;
  const fullTitle = title.includes(name) ? title : `${title} - ${name}`;
  const preview = { title: fullTitle, description, images: [image] };

  return {
    title: { absolute: fullTitle },
    description,
    keywords: [keywords, name].filter(Boolean).join(", "),
    alternates: { canonical: path },
    openGraph: {
      siteName: name,
      url: path,
      ...preview,
      ...(published
        ? { type: "article", publishedTime: published, authors: [name] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", ...preview },
  };
};
