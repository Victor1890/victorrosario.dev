"use client";

import { motion } from "framer-motion";
import { useGitHubSummary } from "../hooks/useGitHubStats";
import StatsCard from "./StatsCard";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function GitHubSummaryCards() {
  const { data: github } = useGitHubSummary();

  const githubStats = [
    { title: "Repos", value: github?.repos },
    { title: "Gists", value: github?.gists },
    { title: "Followers", value: github?.followers },
    { title: "Stars", value: github?.githubStars },
    { title: "Forked", value: github?.forks },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-px bg-gray-200 dark:bg-darkSecondary border border-gray-200 dark:border-darkSecondary mb-12"
    >
      {githubStats.map((stat, index) => (
        <StatsCard key={index} title={stat.title} value={stat.value} />
      ))}
    </motion.div>
  );
}
