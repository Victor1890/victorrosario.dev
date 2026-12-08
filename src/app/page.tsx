import type { Metadata } from "next";
import siteConfig, { featuredSocialLinks } from "@content/siteConfig";
import pageMeta from "@content/meta";
import { listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Home from "@views/Home";

export const metadata: Metadata = buildMetadata(pageMeta.home, "/");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.person.name,
  url: siteConfig.url,
  jobTitle: siteConfig.person.role,
  sameAs: featuredSocialLinks.map((link) => link.url),
  description: siteConfig.description,
};

export default function Page() {
  const blogs = listEntries("blog");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Home blogs={blogs.slice(0, 3)} totalBlogs={blogs.length} />
    </>
  );
}
