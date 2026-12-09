import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { getWritingStats } from "@/modules/editorial/server";
import { StatsPage } from "@/modules/stats";
import {
  getContributionActivity,
  getGitHubSummary,
} from "@/modules/stats/server";
import { buildMetadata } from "@/shared/libs/metadata";

export const metadata: Metadata = buildMetadata(pageMeta.stats, "/stats");

// GitHub numbers refresh once a day.
export const revalidate = 86400;

export default async function Page() {
  const [github, activity] = await Promise.all([
    getGitHubSummary(),
    getContributionActivity(),
  ]);

  return (
    <StatsPage
      writing={getWritingStats()}
      github={github}
      activity={activity}
    />
  );
}
