import Markdown from "@components/Markdown";
import pageMeta from "@content/meta";
import { getPost } from "@lib/content";
import metadata from "@lib/metadata";
import StaticPage from "@views/StaticPage";

export const generateMetadata = () => metadata(pageMeta.privacy, "/privacy");

export default function Page() {
  const { content, ...page } = getPost("pages", "privacy");

  return (
    <StaticPage page={page}>
      <Markdown source={content} />
    </StaticPage>
  );
}
