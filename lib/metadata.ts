import type { Metadata } from "next";
import siteConfig from "@content/siteConfig";
import { PageData } from "./types";

/* Next replaces nested objects instead of merging them, so each page gets the full set. */
export default function buildMetadata(
  { title, description, image, keywords }: PageData,
  path: string,
): Metadata {
  return {
    title,
    description,
    keywords: [keywords, siteConfig.person.name].filter(Boolean).join(", "),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.person.name,
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image" },
  };
}
