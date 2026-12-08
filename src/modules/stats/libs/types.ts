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

export type ContributionDay = { date: string; contributionCount: number };

export type ContributionCalendar = {
  name: string;
  weeks: { contributionDays: ContributionDay[] }[];
};

/* What `/api/stats/github` answers. */
export type GitHubSummary = {
  repos: number;
  gists: number;
  followers: number;
  githubStars: number;
  forks: number;
};

/* What `/api/stats/github-contribution` answers. */
export type ContributionActivity = {
  name: string;
  contributions: (ContributionDay & { shortDate: string })[];
  contributionCountByDayOfWeek: { day: string; count: number }[];
};
