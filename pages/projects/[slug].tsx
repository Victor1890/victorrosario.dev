import { GetStaticPropsContext } from "next";
import { MDXRemote } from "next-mdx-remote";
import Link from "next/link";
import MDXComponents from "@components/MDXComponents";
import Metadata from "@components/MetaData";
import PageHeader from "@components/PageHeader";
import TableOfContents from "@components/TableOfContents";
import siteConfig from "@content/siteConfig";
import { getPost, getSlugs } from "@lib/content";
import { Post } from "@lib/types";

export default function ProjectPage({ project }: { project: Post }) {
  const links = [
    { label: "Live preview", href: project.previewURL },
    { label: "View code", href: project.githubURL },
  ].filter((link) => link.href);

  return (
    <>
      <Metadata
        title={project.title}
        suffix={siteConfig.person.name}
        description={project.excerpt}
        previewImage={`${siteConfig.url}${project.image}`}
        keywords={project.keywords}
      />
      <TableOfContents tableOfContents={project.tableOfContents} />

      <PageHeader
        watermark="work"
        eyebrow="Project"
        title={project.title}
        description={project.excerpt}
        className="pb-24"
      >
        <div className="flex flex-wrap gap-4 mb-10 font-mono text-[11px] tracking-[0.3em] uppercase">
          <Link href="/projects">← All projects</Link>
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href!}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="max-w-3xl font-barlow prose-typography">
          <MDXRemote {...project.source} components={MDXComponents} />
        </div>
      </PageHeader>
    </>
  );
}

export async function getStaticProps({ params }: GetStaticPropsContext) {
  return {
    props: { project: await getPost("projects", params!.slug as string) },
  };
}

export async function getStaticPaths() {
  const paths = getSlugs("projects").map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
}
