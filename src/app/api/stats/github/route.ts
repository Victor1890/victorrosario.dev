import { fetchGithub, getGithubStarsAndForks } from "@lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  const {
    public_repos: repos,
    public_gists: gists,
    followers,
  } = await fetchGithub();
  const { githubStars, forks } = await getGithubStarsAndForks();

  return Response.json(
    { repos, gists, followers, githubStars, forks },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
      },
    },
  );
}
