import React from "react";
import Watermark from "@/shared/components/Watermark";
import Eyebrow from "@/shared/components/Eyebrow";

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
      <Watermark className="-right-2 top-8" strong>{watermark}</Watermark>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className="animate-rise space-y-4 mb-12 max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>

          <p className="text-base text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-darkBorder pl-4 py-0.5">
            {description}
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}
