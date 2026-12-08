import type { IconType } from "react-icons/lib";
import {
  SiArchlinux,
  SiAstro,
  SiDocker,
  SiElectron,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";

type SkillType = {
  name: string;
  Icon: IconType;
  level?: number; // Proficiency level 1-100
  category?: string; // Frontend, Backend, Database, etc.
};

const skills: SkillType[] = [
  { name: "TypeScript", Icon: SiTypescript, category: "Frontend" },
  { name: "JavaScript", Icon: SiJavascript, category: "Frontend" },
  { name: "React", Icon: SiReact, category: "Frontend" },
  { name: "Next.js", Icon: SiNextdotjs, category: "Frontend" },
  { name: "Astro", Icon: SiAstro, category: "Frontend" },
  { name: "Redux", Icon: SiRedux, category: "Frontend" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, category: "Frontend" },
  { name: "HTML", Icon: SiHtml5, category: "Frontend" },
  { name: "Node.js", Icon: SiNodedotjs, category: "Backend" },
  { name: "PostgreSQL", Icon: SiPostgresql, category: "Backend" },
  { name: "Laravel", Icon: SiLaravel, category: "Backend" },
  { name: "PHP", Icon: SiPhp, category: "Backend" },
  { name: "Python", Icon: SiPython, category: "Backend" },
  { name: "Docker", Icon: SiDocker, category: "Tools" },
  { name: "GitHub Actions", Icon: SiGithubactions, category: "Tools" },
  { name: "Git", Icon: SiGit, category: "Tools" },
  { name: "Arch Linux", Icon: SiArchlinux, category: "Tools" },
  { name: "Bash", Icon: SiGnubash, category: "Tools" },
  { name: "Electron", Icon: SiElectron, category: "Tools" },
  { name: "OpenAI", Icon: TbBrandOpenai, category: "AI" },
];

export default skills;
