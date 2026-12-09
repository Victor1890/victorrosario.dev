import Link from "next/link";
import * as motion from "framer-motion/client";
import { FiExternalLink } from "react-icons/fi";
import type { UtilityType } from "../constants/utilitiesData";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 160, damping: 22 },
  },
};

export default function UtilitySection({
  utility,
  index,
}: {
  utility: UtilityType;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div>
      {/* Category header */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-6"
      >
        <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
          {num}
        </span>
        <div className="h-px w-5 bg-gray-300 dark:bg-gray-600" />
        <h2 className="text-sm font-mono tracking-[0.25em] uppercase text-gray-700 dark:text-gray-300 font-semibold">
          {utility.title}
        </h2>
        <div className="h-px flex-1 bg-gray-200 dark:bg-gray-600" />
      </motion.div>

      {/* Tool cards grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-gray-200 dark:bg-darkSecondary border border-gray-200 dark:border-neutral-700"
      >
        {utility.data.map((item) => {
          const Icon = item.Icon;
          return (
            <motion.div
              key={item.name}
              variants={itemVariants}
              className="h-full"
            >
              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                title={`${item.name} — ${item.description}`}
                className="group flex items-center gap-4 p-5 h-full bg-white dark:bg-darkPrimary hover:bg-gray-50 dark:hover:bg-darkSecondary transition-colors duration-200"
              >
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-gray-200 dark:border-gray-700 group-hover:border-gray-400 dark:group-hover:border-gray-500 transition-colors text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
                  {/* @ts-ignore */}
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-gray-900 dark:group-hover:text-white truncate">
                      {item.name}
                    </span>
                    <FiExternalLink className="w-3.5 h-3.5 flex-shrink-0 text-gray-600 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
