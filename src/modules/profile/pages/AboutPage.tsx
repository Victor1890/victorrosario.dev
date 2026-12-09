"use client";

import { motion } from "framer-motion";
import PageHeader from "@/shared/components/PageHeader";
import { education } from "../constants/experience";
import ExperienceTimeline from "../components/ExperienceTimeline";

export default function About({
  about,
  children,
}: {
  about: { title: string; excerpt: string };
  children: React.ReactNode;
}) {
  return (
    <>

      <PageHeader
        watermark="/about"
        eyebrow="Profile — 001"
        title={about.title}
        description={about.excerpt}
        className="pb-16"
      >
        {/* Prose content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose-typography max-w-max"
        >
          {children}
        </motion.div>
      </PageHeader>

      <ExperienceTimeline />

      {/* ── Education ── */}
      <div className="relative w-full px-6 sm:px-8 lg:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-10">
            Education
          </h2>
          {education.map((item) => (
            <div
              key={item.title}
              className="border border-gray-200 dark:border-neutral-700 p-6"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {item.school}
              </p>
              <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mt-0.5">
                {item.date} · {item.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
