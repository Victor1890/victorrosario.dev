import type { ContributionCalendar, Profile, Repository } from "./types";

/* GitHub refused, rate limited or could not be reached. */
export class GitHubUnavailable extends Error {}

const query = `
  query userInfo($LOGIN: String!, $FROM: DateTime!, $TO: DateTime!) {
    user(login: $LOGIN) {
      name
      contributionsCollection(from: $FROM, to: $TO) {
        contributionCalendar {
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

export function createGitHubClient({
  user,
  token,
  fetch,
}: {
  user: string;
  token?: string;
  fetch: typeof globalThis.fetch;
}) {
  async function request(path: string, init: RequestInit = {}) {
    let response: Response;
    try {
      // Public endpoints work without a token (with a lower rate limit).
      response = await fetch(`https://api.github.com${path}`, {
        ...init,
        headers: token ? { Authorization: `token ${token}` } : {},
      });
    } catch {
      throw new GitHubUnavailable("GitHub is unreachable");
    }

    if (response.ok) return response.json();

    const rateLimited =
      response.status === 429 ||
      response.headers.get("x-ratelimit-remaining") === "0";
    throw new GitHubUnavailable(
      rateLimited
        ? "GitHub rate limit reached"
        : `GitHub answered ${response.status}`,
    );
  }

  return {
    profile: (): Promise<Profile> => request(`/users/${user}`),

    repos: (): Promise<Repository[]> =>
      request(`/users/${user}/repos?per_page=100`),

    async contributions(
      from: string,
      to: string,
    ): Promise<ContributionCalendar> {
      const { data, errors } = await request("/graphql", {
        method: "POST",
        body: JSON.stringify({
          query,
          variables: { LOGIN: user, FROM: from, TO: to },
        }),
      });
      if (!data?.user)
        throw new GitHubUnavailable(errors?.[0]?.message ?? "No GitHub user");

      return {
        name: data.user.name,
        weeks: data.user.contributionsCollection.contributionCalendar.weeks,
      };
    },
  };
}
