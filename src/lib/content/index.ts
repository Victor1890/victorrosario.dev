/*
 * Blog posts, projects and standalone pages. Server only.
 * Drafts are invisible, and invalid frontmatter throws.
 */
import type { ReactNode } from "react";
import { createContent, type Heading, type Kind, type Summary } from "./core";
import { fsSource } from "./fs-source";
import { renderMarkdown } from "./render";

export type { Heading, Kind, Page, Post, Project, Summary } from "./core";

export type Entry<K extends Kind> = Summary<K> & {
  headings: Heading[];
  body: ReactNode;
};

const content = createContent(fsSource);

/* Projects in their hand-picked order; everything else newest first. */
export const listEntries = <K extends Kind>(kind: K): Summary<K>[] =>
  content.list(kind);

/* Throws when the slug is unknown or still a draft. */
export function getEntry<K extends Kind>(kind: K, slug: string): Entry<K> {
  const { markdown, ...entry } = content.get(kind, slug);
  return { ...entry, body: renderMarkdown(markdown) } as unknown as Entry<K>;
}
