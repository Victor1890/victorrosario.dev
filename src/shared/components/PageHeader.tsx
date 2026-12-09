import React from "react";

interface PageHeaderProps {
  /** Large background watermark text, e.g. "about" or "/uses" */
  watermark: string;
  /** Mono eyebrow label above the title, e.g. "Profile — 001" */
  eyebrow: string;
  /** Page title rendered as h1 */
  title: string;
  /** Description rendered with left-border accent below the title */
  description: string;
  /** Content rendered inside the max-w-7xl container below the header */
  children?: React.ReactNode;
  /** Extra classes on the outermost wrapper — use for padding overrides */
  className?: string;
}

export default function PageHeader({
  watermark,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: PageHeaderProps) {
  return (
    <div
      className={`relative w-full pt-20 px-6 sm:px-8 lg:px-12 overflow-hidden ${className}`}
    >
      {/* Watermark */}
      <div
        className="absolute -right-2 top-8 font-black select-none pointer-events-none leading-none tracking-tighter bg-gradient-to-b from-gray-300 to-gray-50 dark:from-[#232628] dark:to-darkPrimary bg-clip-text text-transparent"
        style={{ fontSize: "clamp(5rem, 16vw, 13rem)" }}
        aria-hidden="true"
      >
        {watermark}
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className="animate-rise space-y-4 mb-12 max-w-2xl">
          <div className="flex items-center gap-3">
            <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 flex-shrink-0" />
            <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>

          <p className="text-base text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-700 pl-4 py-0.5">
            {description}
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}
