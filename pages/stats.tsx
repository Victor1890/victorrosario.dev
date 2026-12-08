import GitHubActivityGraph from "@components/GitHubActivityGraph";
import GitHubCalendar from "react-github-calendar";
import MetaData from "@components/MetaData";
import PageHeader from "@components/PageHeader";
import React from "react";
import StatsCard from "@components/Stats/StatsCard";
import fetcher from "@lib/fetcher";
import pageMeta from "@content/meta";
import { motion } from "framer-motion";
import { useDarkMode } from "@context/darkModeContext";
import useSWR from "swr";
import siteConfig from "@content/siteConfig";
import { getAllMeta } from "@lib/content";

type Stats = {
  title: string;
  value: string;
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

/* Shared section-header used by each sub-section */
function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
}) {
  return (
    <div className="mb-8 space-y-3">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3"
      >
        <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
        <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-500 dark:text-gray-500">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 }}
        className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-sm text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-700 pl-4 py-0.5 max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

export default function Stats({
  writing,
}: {
  writing: { posts: number; words: number; minutes: number };
}) {
  const { isDarkMode } = useDarkMode();

  const { data: github } = useSWR("/api/stats/github", fetcher);

  const writingStats: Stats[] = [
    { title: "Total Posts", value: writing.posts.toLocaleString("en-US") },
    { title: "Words", value: writing.words.toLocaleString("en-US") },
    { title: "Reading Minutes", value: writing.minutes.toLocaleString("en-US") },
  ];

  const githubStats: Stats[] = [
    { title: "Repos", value: github?.repos },
    { title: "Gists", value: github?.gists },
    { title: "Followers", value: github?.followers },
    { title: "Stars", value: github?.githubStars },
    { title: "Forked", value: github?.forks },
  ];

  return (
    <>
      <MetaData
        title={pageMeta.stats.title}
        description={pageMeta.stats.description}
        previewImage={pageMeta.stats.image}
        keywords={pageMeta.stats.keywords}
      />

      <PageHeader
        watermark="stats"
        eyebrow="Dashboard — 001"
        title="Statistics"
        description="Stats about my writing and GitHub activity."
        className="pb-24"
      >
        {/* ═══════════════════════════════════════════ */}
        {/* Writing Section                             */}
        {/* ═══════════════════════════════════════════ */}
        <div className="mb-20">
          <SectionHeading
            eyebrow="Writing"
            title="Blog Statistics"
            description="Articles published on this site."
          />
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-3 gap-px bg-gray-200 dark:bg-darkSecondary border border-gray-200 dark:border-darkSecondary"
          >
            {writingStats.map((stat, index) => (
              <StatsCard key={index} title={stat.title} value={stat.value} />
            ))}
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════ */}
        {/* GitHub Section                              */}
        {/* ═══════════════════════════════════════════ */}
        <div className="mb-20">
          <SectionHeading
            eyebrow="GitHub"
            title="GitHub Activity"
            description="Open source contributions, repositories, and coding activity on GitHub."
          />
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

          {/* Contribution calendar */}
          <div className="mb-12">
            <div className="overflow-x-auto text-black dark:text-white">
              <GitHubCalendar
                username={siteConfig.githubUser}
                colorScheme={isDarkMode ? "dark" : "light"}
              />
            </div>
          </div>

          {/* GitHub charts — 2 col grid */}
          <GitHubActivityGraph />
        </div>
      </PageHeader>
    </>
  );
}

export async function getStaticProps() {
  const posts = getAllMeta("blogs");
  return {
    props: {
      writing: {
        posts: posts.length,
        words: posts.reduce((sum, p) => sum + p.readingTime.words, 0),
        minutes: Math.ceil(
          posts.reduce((sum, p) => sum + p.readingTime.minutes, 0),
        ),
      },
    },
  };
}
