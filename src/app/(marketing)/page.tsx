import type { Metadata } from "next";
import siteConfig, { featuredSocialLinks } from "@/content/siteConfig";
import pageMeta from "@/content/meta";
import { LatestPosts } from "@/modules/editorial";
import { listEntries } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";
import { HomePage } from "@/modules/profile";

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
      <HomePage
        latestPosts={
          <LatestPosts blogs={blogs.slice(0, 3)} totalBlogs={blogs.length} />
        }
      />
    </>
  );
}
