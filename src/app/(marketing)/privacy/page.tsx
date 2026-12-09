import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { EntryDetailPage } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";

export const metadata: Metadata = buildMetadata(pageMeta.privacy, "/privacy");

export default function Page() {
  return <EntryDetailPage kind="page" slug="privacy" />;
}
