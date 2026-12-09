import { PageMeta } from "@/shared/libs/types";
import siteConfig from "./siteConfig";

const image = `${siteConfig.url}/images/og-image.jpg`;

const pageMeta: PageMeta = {
  home: {
    title: "Victor Rosario - Senior Software Engineer",
    description: siteConfig.description,
    image,
    keywords: "portfolio, full-stack developer, react, node.js, typescript, Dominican Republic",
  },
  about: {
    title: "About",
    description: "Victor Rosario, Senior Software Engineer from the Dominican Republic: biography, work experience and education.",
    image,
    keywords: "about, experience, education",
  },
  stats: {
    title: "Statistics",
    description: "GitHub activity and blog writing statistics of Victor Rosario, Senior Software Engineer.",
    image,
    keywords: "stats, github",
  },
  utilities: {
    title: "Utilities",
    description: "The editors, apps, services and hardware Victor Rosario uses to build software.",
    image,
    keywords: "uses, tools, setup",
  },
  blogs: {
    title: "Blog",
    description: "Articles by Victor Rosario on Node.js, React, TypeScript, databases and web performance.",
    image,
    keywords: "blog, node.js, react, performance",
  },
  projects: {
    title: "Projects",
    description: "Projects by Victor Rosario: government platforms, open source contributions and web applications.",
    image,
    keywords: "projects, open source",
  },
  privacy: {
    title: "Privacy Policy",
    description: "How this website handles your data.",
    image,
    keywords: "privacy",
  },
};

export default pageMeta;
