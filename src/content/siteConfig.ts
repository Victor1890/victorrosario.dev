export type SocialIconKey = "linkedin" | "github" | "mail";

const email = "hello@victorrosario.dev";

const siteConfig = {
  url: "https://www.victorrosario.dev",
  githubUser: "Victor1890",
  person: {
    name: "Victor Rosario",
    firstName: "Victor",
    lastName: "Rosario",
    initials: "VR",
    role: "Senior Software Engineer",
    profileImage: "/images/portrait.jpg",
    email,
    location: "Dominican Republic",
  },
  description:
    "Victor Rosario is a Senior Software Engineer from the Dominican Republic building scalable web applications with TypeScript, React, Node.js and PostgreSQL.",

  socialLinks: [
    {
      title: "Github",
      icon: "github" as SocialIconKey,
      url: "https://github.com/Victor1890",
      featured: true,
    },
    {
      title: "LinkedIn",
      icon: "linkedin" as SocialIconKey,
      url: "https://www.linkedin.com/in/victor-rosario-dev",
      featured: true,
    },
    {
      title: "Mail",
      icon: "mail" as SocialIconKey,
      url: `mailto:${email}`,
      featured: false,
    },
  ],

  home: {
    hero: {
      availabilityBadge: "Available for work",
      greeting: "Hi, I'm",
      roleLine: "Senior Software Engineer",
      tagline: "Turning your vision into reality with code and design.",
      primaryCta: { label: "Download CV", url: "/Victor Rosario - Senior Software Engineer.pdf" },
      secondaryCta: { label: "Get in Touch", url: "#contact" },
      socialLabel: "Connect:",
      experienceBadge: {
        value: "6+",
        title: "Years",
        description: "Industry Experience",
      },
      projectsBadge: { value: "20+", title: "Projects" },
    },
    skillsSection: {
      eyebrow: "Technical Expertise",
      title: "Skills & Technologies",
      description: "The technologies I use to build production-grade web applications",
    },
    blogsSection: {
      eyebrow: "Latest Writing",
      title: "Featured Articles",
      description: "Notes on engineering, performance and things I'm building",
      ctaLabel: "View All",
    },
  },

  contact: {
    eyebrow: "Let's Work Together",
    title: "Get in Touch",
    description:
      "Have a project, a role or just want to say hi? Send a message and I'll get back to you soon.",
    email: { title: "Email", responseTime: "Response within 24 hours" },
    location: { title: "Location", value: "Dominican Republic" },
    availability: {
      title: "Availability",
      value: "Open to freelance work and full-time roles",
    },
    socialTitle: "Connect",
    servicesTitle: "Services",
    services: ["Web Development", "AI Integration", "Frontend Architecture", "Mentorship"],
    privacyNote: "Your information is safe and will never be shared with third parties.",
  },

  footer: {
    description:
      "Senior Software Engineer focused on clean architecture, reliability and performance.",
  },
} as const;

export const featuredSocialLinks = siteConfig.socialLinks.filter(
  (socialLink) => socialLink.featured,
);

export default siteConfig;
