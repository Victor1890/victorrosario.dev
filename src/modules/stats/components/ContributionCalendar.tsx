"use client";

import GitHubCalendar from "react-github-calendar";
import siteConfig from "@/content/siteConfig";
import { useDarkMode } from "@/shared/context/darkModeContext";

export default function ContributionCalendar() {
  const { isDarkMode } = useDarkMode();

  return (
    <div className="overflow-x-auto text-black dark:text-white">
      <GitHubCalendar
        username={siteConfig.githubUser}
        colorScheme={isDarkMode ? "dark" : "light"}
      />
    </div>
  );
}
