export const listPages = {
  blog: {
    watermark: "blog",
    eyebrow: "Writing — 001",
    title: "Blog",
    description: (count: number) =>
      `Notes on engineering, performance and things I'm building. ${count} articles published.`,
  },
  project: {
    watermark: "work",
    eyebrow: "Projects — 001",
    title: "Projects",
    description: (count: number) =>
      `I've built various projects ranging from simple experiments to complex applications. ${count} featured here.`,
  },
};
