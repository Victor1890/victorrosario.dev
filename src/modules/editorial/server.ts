/*
 * Blog posts, projects and standalone pages. Server only.
 * Drafts are invisible, and invalid frontmatter throws.
 */
import "server-only";
import { listEntries } from "./libs/entries";
import { buildFeed } from "./libs/feedBuilder";

export { getEntry, listEntries } from "./libs/entries";
export { entryRoute } from "./libs/entryRoute";
export { default as EntryDetailPage } from "./pages/EntryDetailPage";

export const generateFeed = () => buildFeed(listEntries("blog"));

/* The address and date of every post and project. */
export const getSitemapEntries = (): { href: string; date: string }[] =>
  [...listEntries("blog"), ...listEntries("project")].map(({ href, date }) => ({
    href,
    date,
  }));

export function getWritingStats() {
  const posts = listEntries("blog");

  return {
    posts: posts.length,
    words: posts.reduce((sum, p) => sum + p.readingTime.words, 0),
    minutes: Math.ceil(
      posts.reduce((sum, p) => sum + p.readingTime.minutes, 0),
    ),
  };
}
