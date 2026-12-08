import { MDXRemote } from "next-mdx-remote";
import { motion } from "framer-motion";
import MetaData from "@components/MetaData";
import MDXComponents from "@components/MDXComponents";
import PageHeader from "@components/PageHeader";
import pageMeta from "@content/meta";
import { education, experiences } from "@content/experience";
import { getPost } from "@lib/content";
import { Post } from "@lib/types";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 160, damping: 22 },
  },
};

export default function About({ about }: { about: Post }) {
  return (
    <>
      <MetaData
        title={pageMeta.about.title}
        description={pageMeta.about.description}
        previewImage={pageMeta.about.image}
        keywords={pageMeta.about.keywords}
      />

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
          <MDXRemote {...about.source} components={MDXComponents} />
        </motion.div>
      </PageHeader>

      {/* ── Experience ── */}
      <div className="relative w-full px-6 sm:px-8 lg:px-12 pb-20 print:hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex items-center gap-4 mb-10">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
              <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-500 dark:text-gray-500">
                Career
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
            >
              Recent Experience
            </motion.h2>
            <div className="h-px flex-1 bg-gray-200 dark:bg-neutral-700 hidden sm:block" />
          </div>

          {/* Experience cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-px bg-gray-200 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-700"
          >
            {experiences.map((experience) => (
              <motion.div
                key={experience.company}
                variants={itemVariants}
                className="bg-white dark:bg-darkPrimary p-6 flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                      {experience.position}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {experience.company}
                    </p>
                    <p className="text-xs font-mono text-gray-500 mt-0.5">
                      {experience.location}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-gray-500 whitespace-nowrap">
                    {experience.date}
                  </p>
                </div>
                <ul className="list-disc text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-l-2 border-gray-200 dark:border-gray-700 pl-8">
                  {experience.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500">
                  {experience.skills.join(" · ")}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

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
              <p className="text-xs font-mono text-gray-500 mt-0.5">
                {item.date} · {item.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  return { props: { about: await getPost("pages", "about") } };
}
