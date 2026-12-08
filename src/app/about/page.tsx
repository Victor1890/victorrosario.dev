import type { Metadata } from "next";
import Markdown from "@components/Markdown";
import pageMeta from "@content/meta";
import { getPost } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import About from "@views/About";

export const metadata: Metadata = buildMetadata(pageMeta.about, "/about");

export default function Page() {
  const { content, ...about } = getPost("pages", "about");

  return (
    <About about={about}>
      <Markdown source={content} />
    </About>
  );
}
