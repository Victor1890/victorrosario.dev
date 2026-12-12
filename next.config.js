/**
 * @type {import('next').NextConfig}
 */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      // URLs from the previous site.
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/home", destination: "/", permanent: false },
      { source: "/cv", destination: "/Victor Rosario - Senior Software Engineer.pdf", permanent: false },
      { source: "/rss", destination: "/feed.xml", permanent: false },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: false },
    ];
  },
};
