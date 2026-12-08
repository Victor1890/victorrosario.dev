import { getGithubContribution } from "@lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  // GitHub's GraphQL API requires a token.
  if (!process.env.GITHUB_TOKEN) {
    return Response.json({ error: "GITHUB_TOKEN is not set" }, { status: 503 });
  }

  return Response.json(await getGithubContribution(), {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
