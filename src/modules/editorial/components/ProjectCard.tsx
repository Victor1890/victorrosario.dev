import { BsGithub } from "react-icons/bs";
import { MdOutlineLink } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import type { Project as ProjectEntry } from "../libs/core";

export default function Project({
  project,
  featured = false,
}: {
  project: ProjectEntry;
  featured?: boolean;
}) {
  return (
    <div
      className={`flex border border-gray-200 dark:border-darkBorder bg-white dark:bg-darkPrimary hover:bg-gray-50 dark:hover:bg-darkSecondary transition-colors group ${
        featured
          ? "sm:col-span-2 lg:col-span-3 flex-col md:flex-row"
          : "flex-col"
      }`}
    >
      {/* Cover image */}
      {project.image && (
        <div
          className={`relative overflow-hidden shrink-0 border-gray-200 dark:border-darkBorder ${
            featured
              ? "w-full h-56 md:h-auto md:w-80 lg:w-[420px] border-b md:border-b-0 md:border-l order-first md:order-last"
              : "w-full h-40 border-b"
          }`}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            preload={featured}
            fetchPriority={featured ? "high" : undefined}
            sizes={
              featured
                ? "(min-width: 1024px) 420px, (min-width: 768px) 320px, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Content */}
      <div
        className={`flex flex-col flex-1 gap-3 ${
          featured ? "p-6 lg:p-8" : "p-4"
        }`}
      >
        {featured && (
          <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
            Featured
          </span>
        )}

        <div className="flex-1 space-y-2">
          <h2
            className={`font-bold text-gray-900 dark:text-white leading-snug ${
              featured ? "text-xl sm:text-2xl sm:leading-8" : "text-sm"
            }`}
          >
            <Link href={project.href} className="hover:underline">
              {project.title}
            </Link>
          </h2>
          <p
            className={`text-sm text-gray-600 dark:text-gray-400 ${
              featured ? "line-clamp-4 max-w-xl" : "line-clamp-2"
            }`}
          >
            {project.excerpt}
          </p>
        </div>

        {/* Tech tags */}
        {project.tools && project.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {(featured ? project.tools : project.tools.slice(0, 4)).map(
              (tool, index) => (
                <span
                  key={`${tool}-${index}`}
                  className="font-mono text-[9px] tracking-[0.3em] uppercase px-2 py-0.5 border border-gray-200 dark:border-darkBorder text-gray-600 dark:text-gray-400"
                >
                  {tool}
                </span>
              ),
            )}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center gap-4 pt-2 border-t border-gray-100 dark:border-darkBorder mt-auto">
          <Link
            href={project.href}
            className="pointer-coarse:inline-flex pointer-coarse:items-center pointer-coarse:min-h-11 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Details
          </Link>

          {project.githubURL && (
            <Link
              href={project.githubURL}
              title="Source Code on GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 pointer-coarse:min-h-11 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <BsGithub className="w-3.5 h-3.5" />
              Code
            </Link>
          )}

          {project.previewURL && (
            <Link
              href={project.previewURL}
              title="Live Preview"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 pointer-coarse:min-h-11 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <MdOutlineLink className="w-3.5 h-3.5" />
              Preview
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
