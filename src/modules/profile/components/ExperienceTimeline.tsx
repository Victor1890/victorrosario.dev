import * as motion from "framer-motion/client";
import Image from "next/image";
import { experiences } from "../constants/experience";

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

export default function ExperienceTimeline() {
  return (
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
            <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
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
              key={`${experience.company}-${experience.position}`}
              variants={itemVariants}
              className="bg-white dark:bg-darkPrimary p-6 flex flex-col xs:flex-row gap-5"
            >
              {/* Logo, or the initial when the company has none */}
              <div className="flex-shrink-0 w-12 h-12 border border-gray-200 dark:border-gray-700 overflow-hidden flex items-center justify-center bg-white font-bold text-gray-600">
                {experience.logo ? (
                  <Image
                    src={experience.logo}
                    width={48}
                    height={48}
                    className="object-contain w-full h-full"
                    alt={`${experience.company} logo`}
                  />
                ) : (
                  <span aria-hidden="true">{experience.company[0]}</span>
                )}
              </div>
              <div className="flex flex-col gap-3 flex-grow">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    {experience.position}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {experience.company}
                  </p>
                  <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mt-0.5">
                    {experience.location}
                  </p>
                </div>
                <p className="text-xs font-mono text-gray-600 dark:text-gray-400 whitespace-nowrap">
                  {experience.date}
                </p>
              </div>
              {experience.description && (
                <p className="whitespace-pre-line text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-l-2 border-gray-200 dark:border-gray-700 pl-3">
                  {experience.description}
                </p>
              )}
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400">
                {experience.skills?.join(" · ")}
              </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
