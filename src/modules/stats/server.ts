/* GitHub numbers for the stats page. Server only. */
import "server-only";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import siteConfig from "@/content/siteConfig";
import { CONTRIBUTION_DAYS } from "./constants/statsConfig";
import { createGitHubClient, GitHubUnavailable } from "./libs/githubClient";
import { toContributionActivity, toRepoTotals } from "./libs/statsMapper";
import type { ContributionActivity, GitHubSummary } from "./libs/types";

const github = () =>
  createGitHubClient({
    user: siteConfig.githubUser,
    token: process.env.GITHUB_TOKEN,
    fetch,
  });

/*
 * Returns null when GitHub fails during the build. Later, it throws instead,
 * so Next.js keeps serving the last page that had numbers.
 */
async function load<T>(request: () => Promise<T>): Promise<T | null> {
  try {
    return await request();
  } catch (error) {
    const building = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
    if (!building || !(error instanceof GitHubUnavailable)) throw error;
    console.error(error.message);
    return null;
  }
}

export const getGitHubSummary = () =>
  load(async (): Promise<GitHubSummary> => {
    const client = github();
    const [profile, repositories] = await Promise.all([
      client.profile(),
      client.repos(),
    ]);

    return {
      repos: profile.public_repos,
      gists: profile.public_gists,
      followers: profile.followers,
      ...toRepoTotals(repositories),
    };
  });

export async function getContributionActivity() {
  // GitHub's GraphQL API requires a token.
  if (!process.env.GITHUB_TOKEN) return null;

  return load(async (): Promise<ContributionActivity> => {
    const day = 24 * 60 * 60 * 1000;
    // Include the next day in case this server is behind GitHub.
    const calendar = await github().contributions(
      new Date(Date.now() - CONTRIBUTION_DAYS * day).toISOString(),
      new Date(Date.now() + day).toISOString(),
    );
    return toContributionActivity(calendar);
  });
}
