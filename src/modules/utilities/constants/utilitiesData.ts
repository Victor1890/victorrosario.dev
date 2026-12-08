import type { JSX } from "react";
import type { IconType } from "react-icons/lib";
import {
  SiArchlinux,
  SiAnthropic,
  SiAstro,
  SiDuckdb,
  SiFastapi,
  SiGit,
  SiJest,
  SiJira,
  SiLaravel,
  SiMdx,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSwagger,
  SiTypescript,
  SiWordpress,
  SiClaude,
  SiContentful,
  SiDocker,
  SiGithub,
  SiGithubactions,
  SiMacos,
  SiPnpm,
  SiPrettier,
  SiVite,
} from "react-icons/si";
import { FaWindows } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";

export type UtilityType = {
  title: string;
  data: {
    name: string;
    description: string;
    Icon: IconType | JSX.Element;
    link: string;
  }[];
};

type Utilities = {
  title: string;
  description: string;
  lastUpdate: string;
  data: UtilityType[];
};

const utilities: Utilities = {
  title: "Utilities",
  description: "The tools and services I use to build software.",
  lastUpdate: "December 8, 2026",
  data: [
    {
      title: "System",
      data: [
        { name: "Arch Linux", description: "Operating system of the distributions I contribute to", Icon: SiArchlinux, link: "https://archlinux.org/" },
        { name: "macOS", description: "Operating system", Icon: SiMacos, link: "https://www.apple.com/macos/" },
        { name: "Windows", description: "Operating system", Icon: FaWindows, link: "https://www.microsoft.com/windows" },
      ],
    },
    {
      title: "Development",
      data: [
        { name: "GitHub", description: "Code hosting and open source", Icon: SiGithub, link: "https://github.com/Victor1890" },
        { name: "GitHub Actions", description: "Continuous integration and delivery", Icon: SiGithubactions, link: "https://github.com/features/actions" },
        { name: "Docker", description: "Containerized deployments", Icon: SiDocker, link: "https://www.docker.com/" },
        { name: "pnpm", description: "Package manager", Icon: SiPnpm, link: "https://pnpm.io/" },
        { name: "Vite", description: "Frontend build tool", Icon: SiVite, link: "https://vitejs.dev/" },
        { name: "Prettier", description: "Code formatting", Icon: SiPrettier, link: "https://prettier.io/" },
        { name: "Git", description: "Version control", Icon: SiGit, link: "https://git-scm.com/" },
        { name: "TypeScript", description: "Main language, along with JavaScript", Icon: SiTypescript, link: "https://www.typescriptlang.org/" },
        { name: "React", description: "User interfaces", Icon: SiReact, link: "https://react.dev/" },
        { name: "Next.js", description: "React framework", Icon: SiNextdotjs, link: "https://nextjs.org/" },
        { name: "Node.js", description: "Backend runtime", Icon: SiNodedotjs, link: "https://nodejs.org/" },
        { name: "NestJS", description: "Node.js backend framework", Icon: SiNestjs, link: "https://nestjs.com/" },
        { name: "FastAPI", description: "Python APIs", Icon: SiFastapi, link: "https://fastapi.tiangolo.com/" },
        { name: "Laravel", description: "PHP applications", Icon: SiLaravel, link: "https://laravel.com/" },
        { name: "PostgreSQL", description: "Relational database", Icon: SiPostgresql, link: "https://www.postgresql.org/" },
        { name: "MongoDB", description: "Document database", Icon: SiMongodb, link: "https://www.mongodb.com/" },
        { name: "Redis", description: "Caching and real-time messaging", Icon: SiRedis, link: "https://redis.io/" },
        { name: "DuckDB", description: "Analytical database", Icon: SiDuckdb, link: "https://duckdb.org/" },
        { name: "Jest", description: "Unit and integration tests", Icon: SiJest, link: "https://jestjs.io/" },
        { name: "Swagger", description: "API documentation", Icon: SiSwagger, link: "https://swagger.io/" },
        { name: "Jira", description: "Agile planning", Icon: SiJira, link: "https://www.atlassian.com/software/jira" },
      ],
    },
    {
      title: "AI & Content",
      data: [
        { name: "Claude Code", description: "AI coding agent", Icon: SiClaude, link: "https://claude.com/claude-code" },
        { name: "OpenAI", description: "LLM APIs for product features", Icon: TbBrandOpenai, link: "https://openai.com/" },
        { name: "Contentful", description: "Headless CMS", Icon: SiContentful, link: "https://www.contentful.com/" },
        { name: "Claude API", description: "LLM APIs for product features", Icon: SiAnthropic, link: "https://platform.claude.com/" },
        { name: "Astro", description: "Content-driven websites", Icon: SiAstro, link: "https://astro.build/" },
        { name: "WordPress", description: "Content migrations to headless platforms", Icon: SiWordpress, link: "https://wordpress.org/" },
        { name: "MDX", description: "Blog and page content for this site", Icon: SiMdx, link: "https://mdxjs.com/" },
      ],
    },
  ],
};

export default utilities;
