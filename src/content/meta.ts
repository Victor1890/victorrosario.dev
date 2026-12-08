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
    description: "Biography, experience and education of Victor Rosario.",
    image,
    keywords: "about, experience, education",
  },
  stats: {
    title: "Statistics",
    description: "My GitHub activity and writing statistics.",
    image,
    keywords: "stats, github",
  },
  utilities: {
    title: "Utilities",
    description: "The tools and services I use to build software.",
    image,
    keywords: "uses, tools, setup",
  },
  blogs: {
    title: "Blog",
    description: "Notes on engineering, performance and things I'm building.",
    image,
    keywords: "blog, node.js, react, performance",
  },
  projects: {
    title: "Projects",
    description: "Government platforms, open source contributions and web applications I have built.",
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
