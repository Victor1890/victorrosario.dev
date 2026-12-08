import type {
  ContributionActivity,
  ContributionCalendar,
  Repository,
} from "./types";

export function toRepoTotals(repositories: Repository[]) {
  const own = repositories.filter((repository) => !repository.fork);

  return {
    githubStars: own.reduce((sum, r) => sum + r.stargazers_count, 0),
    forks: own.reduce((sum, r) => sum + r.forks_count, 0),
  };
}

// Indexed like `getUTCDay`.
const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function toContributionActivity({
  name,
  weeks,
}: ContributionCalendar): ContributionActivity {
  const counts = weekdays.map(() => 0);
  const contributions: ContributionActivity["contributions"] = [];

  weeks.forEach((week) =>
    week.contributionDays.forEach((day) => {
      const date = new Date(day.date);
      counts[date.getUTCDay()] += day.contributionCount;
      contributions.push({ ...day, shortDate: String(date.getUTCDate()) });
    }),
  );

  return {
    name,
    contributions,
    contributionCountByDayOfWeek: [1, 2, 3, 4, 5, 6, 0].map((index) => ({
      day: weekdays[index],
      count: counts[index],
    })),
  };
}
