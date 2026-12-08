import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { getEntry } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import StaticPage from "@views/StaticPage";

export const metadata: Metadata = buildMetadata(pageMeta.privacy, "/privacy");

export default function Page() {
  const { body, ...page } = getEntry("page", "privacy");

  return (
    <StaticPage page={page}>
      {body}
    </StaticPage>
  );
}
