"use client";

import Link from "next/link";
import PageHeader from "@components/PageHeader";
import TableOfContents from "@components/TableOfContents";
import { Post } from "@lib/types";

export default function Project({
  project,
  children,
}: {
  project: Post;
  children: React.ReactNode;
}) {
  const links = [
    { label: "Live preview", href: project.previewURL },
    { label: "View code", href: project.githubURL },
  ].filter((link) => link.href);

  return (
    <>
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
          {children}
        </div>
      </PageHeader>
    </>
  );
}
