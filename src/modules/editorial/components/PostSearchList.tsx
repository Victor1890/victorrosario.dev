"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { BiRss } from "react-icons/bi";
import { CgSearch } from "react-icons/cg";
import useTitleSearch from "../hooks/useTitleSearch";
import type { Post } from "../libs/core";
import PostCard from "./PostCard";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

export default function PostSearchList({ posts }: { posts: Post[] }) {
  const { results, query, search, inputRef } = useTitleSearch(posts);

  return (
    <>
      {/* Search bar */}
      <div className="relative mb-8 max-w-xl">
        <CgSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 dark:text-gray-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          aria-label="Search articles"
          onChange={(e) => search(e.target.value)}
          placeholder="Search articles… (Ctrl + /)"
          className="w-full pl-9 pr-4 py-2.5 pointer-coarse:min-h-11 text-sm bg-white dark:bg-darkSecondary border border-gray-200 dark:border-darkBorder text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:border-gray-400 dark:focus:border-gray-600 transition-colors font-mono"
        />
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-4">
        <span role="status" className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
          {query
            ? `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`
            : `${posts.length} articles`}
        </span>
        <Link
          href="/rss"
          title="RSS Feed"
          className="flex items-center gap-1.5 pointer-coarse:min-h-11 pointer-coarse:min-w-11 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <BiRss className="w-3.5 h-3.5" />
          RSS
        </Link>
      </div>

      {/* Blog list */}
      <AnimatePresence mode="wait">
        {results.length > 0 ? (
          <motion.div
            key="results"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="border border-gray-200 dark:border-darkBorder"
          >
            {results.map((blog, index) => (
              <PostCard
                key={blog.slug}
                blog={blog}
                index={index}
                heading="h2"
              />
            ))}
          </motion.div>
        ) : (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center font-mono text-[11px] tracking-[0.4em] uppercase text-gray-600 dark:text-gray-400"
          >
            No results found
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}
