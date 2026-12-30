"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";

import Link from "next/link";
import { BsListUl } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { CgSearch } from "react-icons/cg";
import type { Heading } from "../libs/core";

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const drawer = useRef<HTMLElement>(null);
  const [search, setSearch] = useState("");

  if (!headings.length) return null;

  const filtered = search.trim()
    ? headings.filter((t) =>
        t.text.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : headings;

  return (
    <>
      {/* FAB — flat, no shadow */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="fixed bottom-6 left-6 z-40 print:hidden"
      >
        <button
          type="button"
          popoverTarget="table-of-contents"
          aria-label="Table of Contents"
          className="flex items-center gap-2 px-3 h-9 pointer-coarse:h-11 pointer-coarse:min-w-11 pointer-coarse:justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-mono text-[10px] tracking-[0.35em] uppercase print:hidden"
        >
          <BsListUl className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Contents</span>
        </button>
      </motion.div>

      {/* Left drawer: the browser handles Escape and outside clicks */}
      <aside
        ref={drawer}
        id="table-of-contents"
        popover="auto"
        aria-label="Table of Contents"
        className="fixed inset-y-0 left-0 right-auto m-0 h-full max-h-none w-full sm:w-80 border-0 border-r border-gray-200 dark:border-darkBorder bg-white dark:bg-darkPrimary p-0 backdrop:bg-black/40 print:hidden"
      >
        <div className="flex h-full flex-col">
          {/* Top accent bar */}
          <div className="h-0.5 w-full bg-gray-900 dark:bg-white shrink-0" />

          {/* Drawer header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-darkBorder shrink-0">
            <div>
              <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400 block leading-none mb-1">
                Navigation
              </span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Table of Contents
              </span>
            </div>
            <button
              type="button"
              popoverTarget="table-of-contents"
              popoverTargetAction="hide"
              aria-label="Close"
              className="w-8 h-8 pointer-coarse:size-11 flex items-center justify-center border border-gray-200 dark:border-darkBorder text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition-colors"
            >
              <MdClose className="w-4 h-4" />
            </button>
          </div>

          {/* Search */}
          <div className="px-5 py-3 border-b border-gray-200 dark:border-darkBorder shrink-0">
            <div className="relative">
              <CgSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600 dark:text-gray-400 pointer-events-none" />
              <input
                type="search"
                aria-label="Filter sections"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter sections…"
                className="w-full pl-8 pr-3 py-2 pointer-coarse:min-h-11 text-sm bg-transparent border border-gray-200 dark:border-darkBorder text-gray-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-gray-400 focus:border-gray-900 dark:focus:border-white transition-colors"
              />
            </div>
          </div>

          {/* TOC items */}
          <nav className="flex-1 overflow-y-auto py-4">
            {filtered.length === 0 ? (
              <p className="px-5 py-6 font-mono text-[11px] tracking-[0.35em] uppercase text-gray-600 dark:text-gray-400 text-center">
                No results
              </p>
            ) : (
              filtered.map((item) => (
                <Link
                  key={item.anchor}
                  href={`#${item.anchor}`}
                  onClick={() => {
                    drawer.current?.hidePopover();
                    setSearch("");
                  }}
                  style={{ paddingLeft: `${(item.depth - 2) * 14 + 20}px` }}
                  className={`flex items-start gap-2.5 py-3 pointer-coarse:min-h-11 pr-6 text-sm border-l-2 transition-all group ${
                    item.depth === 2
                      ? "border-transparent hover:border-gray-900 dark:hover:border-white text-gray-900 dark:text-white font-medium hover:bg-gray-50 dark:hover:bg-white/5"
                      : "border-transparent hover:border-gray-400 dark:hover:border-gray-600 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                  }`}
                >
                  {item.depth > 2 && (
                    <span className="mt-[6px] w-1 h-1 rounded-full bg-current shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />
                  )}
                  <span className="leading-snug">{item.text}</span>
                </Link>
              ))
            )}
          </nav>

          {/* Footer */}
          <div className="px-5 py-3.5 border-t border-gray-200 dark:border-darkBorder bg-gray-50 dark:bg-darkSecondary shrink-0 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-gray-600 dark:text-gray-400">
              {filtered.length} section{filtered.length !== 1 ? "s" : ""}
            </span>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
