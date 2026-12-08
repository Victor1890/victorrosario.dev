import type { Metadata } from "next";
import Markdown from "@components/Markdown";
import siteConfig from "@content/siteConfig";
import { getPost, getSlugs } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import BlogPost from "@views/BlogPost";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  getSlugs("blogs").map((slug) => ({ slug }));

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("blogs", slug);

  return buildMetadata(
    {
      title: `${post.title} - ${siteConfig.person.name}`,
      description: post.excerpt,
      image: post.image,
      keywords: post.keywords,
    },
    `/blogs/${slug}`,
  );
}

export default async function Page({ params }: Props) {
  const { content, ...post } = getPost("blogs", (await params).slug);

  return (
    <BlogPost post={post}>
      <Markdown source={content} />
    </BlogPost>
  );
}
