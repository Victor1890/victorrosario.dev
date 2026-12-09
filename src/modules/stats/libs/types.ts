export type Repository = {
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
};

export type Profile = {
  public_repos: number;
  public_gists: number;
  followers: number;
};

type ContributionDay = { date: string; contributionCount: number };

export type ContributionCalendar = {
  name: string;
  weeks: { contributionDays: ContributionDay[] }[];
};

/* Profile and repository totals. */
export type GitHubSummary = {
  repos: number;
  gists: number;
  followers: number;
  githubStars: number;
  forks: number;
};

/* Recent contributions, ready for the charts. */
export type ContributionActivity = {
  name: string;
  contributions: (ContributionDay & { shortDate: string })[];
  contributionCountByDayOfWeek: { day: string; count: number }[];
};
