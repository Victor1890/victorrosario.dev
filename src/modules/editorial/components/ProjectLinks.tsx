import Link from "next/link";
import type { Project } from "../libs/core";

export default function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Live preview", href: project.previewURL },
    { label: "View code", href: project.githubURL },
  ].filter((link) => link.href);

  return (
    <div className="flex flex-wrap gap-4 mb-10 text-gray-900 dark:text-white font-mono text-[11px] tracking-[0.3em] uppercase">
      <Link href="/projects" className="pointer-coarse:inline-flex pointer-coarse:items-center pointer-coarse:min-h-11">← All projects</Link>
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href!}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 pointer-coarse:inline-flex pointer-coarse:items-center pointer-coarse:min-h-11"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
