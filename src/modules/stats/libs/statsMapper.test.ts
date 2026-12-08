import assert from "node:assert/strict";
import { test } from "node:test";
import { toContributionActivity, toRepoTotals } from "./statsMapper.ts";

test("counts stars and forks of own repositories only", () => {
  const totals = toRepoTotals([
    { fork: false, stargazers_count: 3, forks_count: 1 },
    { fork: true, stargazers_count: 100, forks_count: 100 },
    { fork: false, stargazers_count: 2, forks_count: 0 },
  ]);

  assert.deepEqual(totals, { githubStars: 5, forks: 1 });
});

test("lists contribution days and totals them per weekday, Monday first", () => {
  // 2024-01-07 was a Sunday.
  const activity = toContributionActivity({
    name: "Someone",
    weeks: [
      { contributionDays: [{ date: "2024-01-07", contributionCount: 4 }] },
      {
        contributionDays: [
          { date: "2024-01-08", contributionCount: 1 },
          { date: "2024-01-14", contributionCount: 2 },
        ],
      },
    ],
  });

  assert.equal(activity.name, "Someone");
  assert.deepEqual(
    activity.contributions.map((day) => day.shortDate),
    ["7", "8", "14"],
  );
  assert.deepEqual(activity.contributionCountByDayOfWeek[0], {
    day: "Monday",
    count: 1,
  });
  assert.deepEqual(activity.contributionCountByDayOfWeek[6], {
    day: "Sunday",
    count: 6,
  });
});
