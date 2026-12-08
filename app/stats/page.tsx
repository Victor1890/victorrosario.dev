import pageMeta from "@content/meta";
import { getAllMeta } from "@lib/content";
import metadata from "@lib/metadata";
import Stats from "@views/Stats";

export const generateMetadata = () => metadata(pageMeta.stats, "/stats");

export default function Page() {
  const posts = getAllMeta("blogs");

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
