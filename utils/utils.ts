export const navigationRoutes: string[] = [
  "home",
  "about",
  "projects",
  "blogs",
  "stats",
  "utilities",
  "privacy",
  "rss",
  "cv",
];

export const TIME_IN_SECONDS = {
  MINUTE: 60,
  FIVE_MINUTES: 60 * 5,
  TEN_MINUTES: 60 * 10,
  FIFTEEN_MINUTES: 60 * 15,
  THIRTY_MINUTES: 60 * 30,
  ONE_HOUR: 60 * 60,
  TWO_HOURS: 60 * 60 * 2,
  THREE_HOURS: 60 * 60 * 3,
  SIX_HOURS: 60 * 60 * 6,
  TWELVE_HOURS: 60 * 60 * 12,
  ONE_DAY: 60 * 60 * 24,
  ONE_WEEK: 60 * 60 * 24 * 7,
} as const;
