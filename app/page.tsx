import siteConfig, { featuredSocialLinks } from "@content/siteConfig";
import pageMeta from "@content/meta";
import { getAllMeta } from "@lib/content";
import metadata from "@lib/metadata";
import Home from "@views/Home";

export const generateMetadata = () => metadata(pageMeta.home, "/");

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
  const blogs = getAllMeta("blogs");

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
