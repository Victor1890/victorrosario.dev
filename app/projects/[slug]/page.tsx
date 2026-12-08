import type { Metadata } from "next";
import Markdown from "@components/Markdown";
import siteConfig from "@content/siteConfig";
import { getPost, getSlugs } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Project from "@views/Project";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  getSlugs("projects").map((slug) => ({ slug }));

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPost("projects", slug);

  return buildMetadata(
    {
      title: `${project.title} - ${siteConfig.person.name}`,
      description: project.excerpt,
      image: project.image,
      keywords: project.keywords,
    },
    `/projects/${slug}`,
  );
}

export default async function Page({ params }: Props) {
  const { content, ...project } = getPost("projects", (await params).slug);

  return (
    <Project project={project}>
      <Markdown source={content} />
    </Project>
  );
}
