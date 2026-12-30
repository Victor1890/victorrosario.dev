"use client";

import { FiPrinter } from "react-icons/fi";

export default function PrintButton() {
  return (
    <button
      title="Print"
      aria-label="Print"
      onClick={() => window.print()}
      className="ml-1 w-7 h-7 pointer-coarse:size-11 flex items-center justify-center border border-gray-200 dark:border-darkBorder text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-gray-500 transition-colors print:hidden"
    >
      <FiPrinter className="w-3 h-3" />
    </button>
  );
}
