import type { Metadata } from "next";
import siteConfig from "@content/siteConfig";
import { getEntry, listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Project from "@views/Project";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  listEntries("project").map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getEntry("project", slug);

  return buildMetadata(
    {
      title: `${project.title} - ${siteConfig.person.name}`,
      description: project.excerpt,
      image: project.image,
      keywords: project.keywords,
    },
    project.href,
  );
}

export default async function Page({ params }: Props) {
  const { body, ...project } = getEntry("project", (await params).slug);

  return (
    <Project project={project}>
      {body}
    </Project>
  );
}
