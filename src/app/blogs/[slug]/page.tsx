import type { Metadata } from "next";
import siteConfig from "@content/siteConfig";
import { getEntry, listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import BlogPost from "@views/BlogPost";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  listEntries("blog").map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getEntry("blog", slug);

  return buildMetadata(
    {
      title: `${post.title} - ${siteConfig.person.name}`,
      description: post.excerpt,
      image: post.image,
      keywords: post.keywords,
    },
    post.href,
  );
}

export default async function Page({ params }: Props) {
  const { body, ...post } = getEntry("blog", (await params).slug);

  return (
    <BlogPost post={post}>
      {body}
    </BlogPost>
  );
}
