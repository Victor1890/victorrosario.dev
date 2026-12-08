import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { getEntry } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";
import { StaticMdxPage } from "@/modules/editorial";

export const metadata: Metadata = buildMetadata(pageMeta.privacy, "/privacy");

export default function Page() {
  const { body, ...page } = getEntry("page", "privacy");

  return (
    <StaticMdxPage page={page}>
      {body}
    </StaticMdxPage>
  );
}
