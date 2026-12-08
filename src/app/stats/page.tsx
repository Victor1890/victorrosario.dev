import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { getWritingStats } from "@/modules/editorial/server";
import { StatsPage } from "@/modules/stats";
import { buildMetadata } from "@/shared/libs/metadata";

export const metadata: Metadata = buildMetadata(pageMeta.stats, "/stats");

export default function Page() {
  return <StatsPage writing={getWritingStats()} />;
}
