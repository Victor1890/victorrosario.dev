"use client";

import { ReactNode, useRef, useState } from "react";
import { MdCheck, MdContentCopy } from "react-icons/md";

const Pre = ({
  children,
  "data-theme": dataTheme,
}: {
  children?: ReactNode;
  "data-theme"?: string;
}) => {
  const textInput = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(textInput.current!.textContent!).catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative mb-3 -mt-3.5"
      data-theme={dataTheme}
    >
      <span role="status" className="sr-only">
        {copied ? "Code copied" : ""}
      </span>
      <button
        aria-label="Copy code"
        type="button"
        onClick={onCopy}
        className={`absolute top-2 right-2 z-10 flex items-center justify-center gap-1.5 px-2.5 py-1.5 pointer-coarse:min-h-11 pointer-coarse:min-w-11 border font-mono text-[10px] tracking-[0.3em] uppercase transition-colors ${
          copied
            ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white"
            : "bg-transparent border-gray-400 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 hover:border-gray-900 dark:hover:border-white"
        }`}
      >
        {copied ? (
          <MdCheck className="w-3 h-3 shrink-0" />
        ) : (
          <MdContentCopy className="w-3 h-3 shrink-0" />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
      </button>

      {/* Focusable so keyboard users can scroll long lines */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre ref={textInput} tabIndex={0} className="blog-pre my-0! w-full! p-0! py-3! border border-gray-200 dark:border-darkBorder">
        {children}
      </pre>
    </div>
  );
};

export default Pre;
