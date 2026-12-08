/**
 * @type {import('next').NextConfig}
 */
module.exports = {
  // Keep production builds from replacing files used by the dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  reactStrictMode: true,
  async redirects() {
    return [
      // URLs from the previous site.
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/home", destination: "/", permanent: false },
      { source: "/cv", destination: "/Victor-Rosario-CV.pdf", permanent: false },
      { source: "/rss", destination: "/feed.xml", permanent: false },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: false },
    ];
  },
};
