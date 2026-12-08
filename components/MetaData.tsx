import { NextSeo } from "next-seo";
import siteConfig from "@content/siteConfig";
import useWindowLocation from "@hooks/useWindowLocation";

type Props = {
  title: string;
  description: string;
  previewImage?: string;
  keywords?: string;
  suffix?: string;
};

export default function MetaData({
  title,
  description,
  previewImage,
  keywords,
  suffix,
}: Props) {
  const { currentURL } = useWindowLocation();
  return (
    <NextSeo
      title={title + (suffix ? ` - ${suffix}` : "")}
      description={
        description || siteConfig.description
      }
      canonical={currentURL}
      additionalMetaTags={[
        {
          name: "author",
          content: siteConfig.person.name,
        },
        {
          name: "robots",
          content:
            "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
        },
        {
          name: "theme-color",
          content: "#000000",
        },
        {
          name: "keywords",
          content: [keywords, siteConfig.person.name].filter(Boolean).join(", "),
        },
      ]}
      additionalLinkTags={[
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/images/og-logo.png" },
      ]}
      openGraph={{
        type: "website",
        url: currentURL,
        title: title + (suffix ? ` - ${suffix}` : ""),
        description:
          description || siteConfig.description,
        profile: {
          firstName: siteConfig.person.firstName,
          lastName: siteConfig.person.lastName,
          username: siteConfig.githubUser,
        },
        article: {
          tags: keywords?.split(","),
          authors: ["https://www.linkedin.com/in/victor-rosario-dev"],
        },
        images: [
          {
            url: previewImage ?? "",
            width: 1200,
            height: 630,
            alt: title,
            type: "image/jpeg",
          },
        ],
        siteName: siteConfig.person.name,
      }}
      twitter={{ cardType: "summary_large_image" }}
    />
  );
}
