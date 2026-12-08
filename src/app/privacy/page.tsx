import type { Metadata } from "next";
import Markdown from "@components/Markdown";
import pageMeta from "@content/meta";
import { getPost } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import StaticPage from "@views/StaticPage";

export const metadata: Metadata = buildMetadata(pageMeta.privacy, "/privacy");

export default function Page() {
  const { content, ...page } = getPost("pages", "privacy");

  return (
    <StaticPage page={page}>
      <Markdown source={content} />
    </StaticPage>
  );
}
