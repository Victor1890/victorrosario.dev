"use client";

import type { Entry } from "../libs/entries";
import siteConfig from "@/content/siteConfig";
import { FiPrinter } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import ScrollProgressBar from "@/modules/editorial/components/ScrollProgressBar";
import TableOfContents from "@/modules/editorial/components/TableOfContents";
import { getFormattedDate } from "@/shared/libs/date";
import { motion } from "framer-motion";

export default function BlogLayout({
  post,
  children,
}: {
  post: Omit<Entry<"blog">, "body">;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mt-[44px] md:mt-[60px]">
      <ScrollProgressBar />
      <TableOfContents headings={post.headings} />

      {/* Page wrapper */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 xl:px-0 pb-20">
        {/* Article header */}
        <header className="pt-10 pb-8 border-b border-gray-200 dark:border-neutral-700 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight"
          >
            {post.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed border-l-2 border-gray-300 dark:border-gray-700 pl-4"
          >
            {post.excerpt}
          </motion.p>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.16 }}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                <Image
                  fill
                  alt={siteConfig.person.name}
                  src={siteConfig.person.profileImage}
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-gray-900 dark:text-white hover:underline"
                >
                  {siteConfig.person.name}
                </Link>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500">
                  {getFormattedDate(new Date(post.date))}
                </p>
              </div>
            </div>

            {/* Reading stats + print */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500">
                {post.readingTime.text}
              </span>
              <span className="text-gray-300 dark:text-gray-700">·</span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500 dark:text-gray-500">
                {post.readingTime.words} words
              </span>
              <button
                title="Print"
                onClick={() => window.print()}
                className="ml-1 w-7 h-7 flex items-center justify-center border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-gray-500 transition-colors print:hidden"
              >
                <FiPrinter className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        </header>

        {/* MDX body */}
        <div className="mt-10 max-w-full font-barlow prose-typography">
          {children}
        </div>
      </div>
    </div>
  );
}
