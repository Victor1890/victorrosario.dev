/* GitHub numbers for the `/api/stats/*` routes. Server only. */
import "server-only";
import siteConfig from "@/content/siteConfig";
import { CACHE_CONTROL, CONTRIBUTION_DAYS } from "./constants/statsConfig";
import { createGitHubClient, GitHubUnavailable } from "./libs/githubClient";
import { toContributionActivity, toRepoTotals } from "./libs/statsMapper";
import type { ContributionActivity, GitHubSummary } from "./libs/types";

const github = () =>
  createGitHubClient({
    user: siteConfig.githubUser,
    token: process.env.GITHUB_TOKEN,
    fetch,
  });

const unavailable = (error: string) =>
  Response.json(
    { error },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );

async function respond(load: () => Promise<unknown>) {
  try {
    return Response.json(await load(), {
      headers: { "Cache-Control": CACHE_CONTROL },
    });
  } catch (error) {
    if (!(error instanceof GitHubUnavailable)) throw error;
    console.error(error.message);
    return unavailable(error.message);
  }
}

export const githubSummaryResponse = () =>
  respond(async (): Promise<GitHubSummary> => {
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

export async function githubContributionResponse() {
  // GitHub's GraphQL API requires a token.
  if (!process.env.GITHUB_TOKEN) return unavailable("GITHUB_TOKEN is not set");

  return respond(async (): Promise<ContributionActivity> => {
    const day = 24 * 60 * 60 * 1000;
    // Include the next day in case this server is behind GitHub.
    const calendar = await github().contributions(
      new Date(Date.now() - CONTRIBUTION_DAYS * day).toISOString(),
      new Date(Date.now() + day).toISOString(),
    );
    return toContributionActivity(calendar);
  });
}
