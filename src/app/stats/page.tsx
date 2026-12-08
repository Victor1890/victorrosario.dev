import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Stats from "@views/Stats";

export const metadata: Metadata = buildMetadata(pageMeta.stats, "/stats");

export default function Page() {
  const posts = listEntries("blog");

  return (
    <Stats
      writing={{
        posts: posts.length,
        words: posts.reduce((sum, p) => sum + p.readingTime.words, 0),
        minutes: Math.ceil(
          posts.reduce((sum, p) => sum + p.readingTime.minutes, 0),
        ),
      }}
    />
  );
}
