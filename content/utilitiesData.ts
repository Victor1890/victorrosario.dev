import { Utilities } from "@lib/types";
import {
  SiArchlinux,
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

const utilities: Utilities = {
  title: "Utilities",
  description: "The tools and services I use to build software.",
  lastUpdate: "December 7, 2026",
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
      ],
    },
    {
      title: "AI & Content",
      data: [
        { name: "Claude Code", description: "AI coding agent", Icon: SiClaude, link: "https://claude.com/claude-code" },
        { name: "OpenAI", description: "LLM APIs for product features", Icon: TbBrandOpenai, link: "https://openai.com/" },
        { name: "Contentful", description: "Headless CMS", Icon: SiContentful, link: "https://www.contentful.com/" },
      ],
    },
  ],
};

export default utilities;
