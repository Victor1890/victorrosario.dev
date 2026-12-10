import type { IconType } from "react-icons/lib";
import {
  SiAstro,
  SiClaudecode,
  SiDocker,
  SiDuckdb,
  SiElectron,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiHtml5,
  SiHtmx,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxt,
  SiOpencode,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSvelte,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbAppWindow, TbBrandOpenai, TbInfinity } from "react-icons/tb";

type SkillType = {
  name: string;
  Icon: IconType;
  level?: number; // Proficiency level 1-100
  category?: string; // Frontend, Backend, Database, etc.
};

const skills: SkillType[] = [
  // Frontend
  { name: "TypeScript", Icon: SiTypescript, category: "Frontend" },
  { name: "JavaScript", Icon: SiJavascript, category: "Frontend" },
  { name: "React", Icon: SiReact, category: "Frontend" },
  { name: "Next.js", Icon: SiNextdotjs, category: "Frontend" },
  { name: "Vue", Icon: SiVuedotjs, category: "Frontend" },
  { name: "Nuxt", Icon: SiNuxt, category: "Frontend" },
  { name: "Svelte", Icon: SiSvelte, category: "Frontend" },
  { name: "SvelteKit", Icon: SiSvelte, category: "Frontend" },
  { name: "Astro", Icon: SiAstro, category: "Frontend" },
  { name: "Redux", Icon: SiRedux, category: "Frontend" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, category: "Frontend" },
  { name: "HTML", Icon: SiHtml5, category: "Frontend" },

  // Backend
  { name: "Node.js", Icon: SiNodedotjs, category: "Backend" },
  { name: "Express", Icon: SiExpress, category: "Backend" },
  { name: "NestJS", Icon: SiNestjs, category: "Backend" },
  { name: "FastAPI", Icon: SiFastapi, category: "Backend" },
  { name: "htmx", Icon: SiHtmx, category: "Backend" },
  { name: "PostgreSQL", Icon: SiPostgresql, category: "Backend" },
  { name: "MySQL", Icon: SiMysql, category: "Backend" },
  { name: "Redis", Icon: SiRedis, category: "Backend" },
  { name: "DuckDB", Icon: SiDuckdb, category: "Backend" },
  { name: "Laravel", Icon: SiLaravel, category: "Backend" },
  { name: "PHP", Icon: SiPhp, category: "Backend" },
  { name: "Python", Icon: SiPython, category: "Backend" },

  // Tools
  { name: "Docker", Icon: SiDocker, category: "Tools" },
  { name: "GitHub Actions", Icon: SiGithubactions, category: "Tools" },
  { name: "Harness", Icon: TbInfinity, category: "Tools" },
  { name: "Git", Icon: SiGit, category: "Tools" },
  { name: "Bash", Icon: SiGnubash, category: "Tools" },
  { name: "Electron", Icon: SiElectron, category: "Tools" },
  { name: "Tauri", Icon: SiTauri, category: "Tools" },

  // AI
  { name: "Electrobun", Icon: TbAppWindow, category: "Tools" },
  { name: "OpenAI - Codex", Icon: TbBrandOpenai, category: "AI" },
  { name: "Anthropic - Claude Code", Icon: SiClaudecode, category: "AI" },
  { name: "OpenCode", Icon: SiOpencode, category: "AI" },
];

export default skills;
