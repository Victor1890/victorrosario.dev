import type { Entry } from "../libs/entries";
import siteConfig from "@/content/siteConfig";
import PrintButton from "./PrintButton";
import Image from "next/image";
import Link from "next/link";
import ScrollProgressBar from "./ScrollProgressBar";
import TableOfContents from "./TableOfContents";
import { getFormattedDate } from "@/shared/libs/date";

export default function PostArticle({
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
        <header className="animate-rise pt-10 pb-8 border-b border-gray-200 dark:border-darkBorder space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight sm:leading-none">
            {post.title}
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed border-l-2 border-gray-300 dark:border-darkBorder pl-4">
            {post.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-gray-200 dark:border-darkBorder">
                <Image
                  fill
                  sizes="32px"
                  alt=""
                  src={siteConfig.person.profileImage}
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-gray-900 dark:text-white hover:underline pointer-coarse:py-3.5"
                >
                  {siteConfig.person.name}
                </Link>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400">
                  {getFormattedDate(new Date(post.date))}
                </p>
              </div>
            </div>

            {/* Reading stats + print */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400">
                {post.readingTime.text}
              </span>
              <span className="text-gray-600 dark:text-gray-400">·</span>
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400">
                {post.readingTime.words} words
              </span>
              <PrintButton />
            </div>
          </div>
        </header>

        {/* MDX body */}
        <div className="mt-10 max-w-full font-barlow prose-typography">
          {children}
        </div>
      </div>
    </div>
  );
}
