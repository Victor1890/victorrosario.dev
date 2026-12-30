import Link from "next/link";
import * as motion from "framer-motion/client";
import Watermark from "@/shared/components/Watermark";
import Eyebrow from "@/shared/components/Eyebrow";

export default function PageNotFound() {
  return (
    <>

      <div className="relative w-full min-h-screen pt-20 px-6 sm:px-8 lg:px-12 overflow-hidden flex items-center">
        {/* Watermark */}
        <Watermark className="-right-2 top-8" size="clamp(5rem, 20vw, 16rem)" strong>404</Watermark>

        <div className="relative mx-auto z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Eyebrow>Error — 404</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white"
          >
            Page not found.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-base text-gray-600 dark:text-gray-400 border-l-2 border-gray-300 dark:border-darkBorder pl-4 py-0.5"
          >
            You didn&apos;t break the internet, but I can&apos;t find what
            you&apos;re looking for. Visit the homepage to get back on track.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 pointer-coarse:min-h-11 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-mono text-[11px] tracking-[0.35em] uppercase transition-opacity hover:opacity-80"
            >
              Take me home
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
}
