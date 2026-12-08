export type Experience = {
  company: string;
  logo?: string;
  position: string;
  date: string;
  location: string;
  skills: string[];
  description: string[];
};

export const experiences: Experience[] = [
  {
    "company": "National Competitiveness Council",
    "logo": "/images/companies/cnc.jpg",
    "position": "Lead Frontend Developer",
    "date": "Sep 2023 – Present",
    "location": "Dominican Republic",
    "skills": [
      "React",
      "Next.js",
      "TypeScript",
      "Zustand",
      "Redux",
      "OpenAI",
      "Claude"
    ],
    "description": [
      "Own the development of large-scale, citizen-facing web platforms from technical planning through production deployment.",
      "Design and evolve frontend architecture using React and modern state management solutions (Zustand, Redux), ensuring scalability and maintainability.",
      "Integrated AI-powered features using LLM APIs (OpenAI, Claude), enabling automation of user workflows and reducing manual user interactions by ~40%.",
      "Developed AI-driven capabilities such as content generation and summarization, improving data processing speed by ~50%.",
      "Implemented streaming and response handling for AI interactions, improving perceived performance and user engagement.",
      "Contributed to high-traffic platforms such as gob.do and internal systems like Meetings, supporting thousands of concurrent users."
    ]
  },
  {
    "company": "Media Revolution, SRL",
    "logo": "/images/companies/media-revolution.jpg",
    "position": "Full-Stack Developer",
    "date": "Sep 2021 – Sep 2023",
    "location": "Dominican Republic",
    "skills": [
      "React",
      "Node.js",
      "PostgreSQL",
      "Next.js",
      "Astro",
      "OpenAI",
      "Claude",
      "Contentful"
    ],
    "description": [
      "Developed and maintained end-to-end web applications using React, Node.js, and PostgreSQL.",
      "Led content migration from WordPress to Contentful, building automation scripts and delivering content through custom web platforms with Next.js and Astro.",
      "Integrated AI services (OpenAI, Claude) to automate content generation and transformation workflows.",
      "Built internal tools leveraging AI for structured data extraction, content enrichment, and automation pipelines.",
      "Implemented backend orchestration for AI requests, including prompt handling, response parsing, retries, and error handling."
    ]
  },
  {
    "company": "PCSD, Parque Cibernético de Santo Domingo",
    "logo": "/images/companies/pcsd.jpg",
    "position": "Software Developer AVR",
    "date": "Aug 2020 – May 2021",
    "location": "Dominican Republic",
    "skills": [
      "Unity 3D",
      "C#",
      "Blender",
      "Firebase"
    ],
    "description": [
      "Built interactive virtual and augmented reality applications with Unity 3D, C# and Firebase.",
      "Designed immersive environments tailored to client objectives."
    ]
  },
  {
    "company": "PCSD, Parque Cibernético de Santo Domingo",
    "logo": "/images/companies/pcsd.jpg",
    "position": "Scrum Master",
    "date": "Aug 2020 – Mar 2021",
    "location": "Dominican Republic",
    "skills": [
      "Agile",
      "Jira",
      "Git",
      "Team Leadership"
    ],
    "description": [
      "Identified and resolved challenges related to performance, productivity and team well-being.",
      "Worked with cross-functional teams to streamline workflows and improve collaboration."
    ]
  },
  {
    "company": "Fur",
    "logo": "/images/companies/fur.jpg",
    "position": "Full-Stack Developer",
    "date": "Jan 2021 – Apr 2021",
    "location": "Dominican Republic",
    "skills": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "description": [
      "Designed and developed web-based sales and order management systems, delivering a 30% increase in sales.",
      "Reviewed and debugged more than 850 lines of code, achieving a 60% reduction in errors.",
      "Optimized UI controls and system performance, which led to a 25% decrease in bounce rate.",
      "Developed 15 automated unit test cases, reducing software errors by 65%."
    ]
  },
  {
    "company": "Yo Navego Seguro",
    "position": "Software Developer",
    "date": "Nov 2020 – Mar 2021",
    "location": "Dominican Republic",
    "skills": [
      "JavaScript",
      "Node.js"
    ],
    "description": [
      "Modernized legacy codebases to align with current JavaScript and Node.js best practices.",
      "Worked closely with project managers to define realistic milestones and deliver incremental value.",
      "Improved overall maintainability and performance of pre-release software projects."
    ]
  },
  {
    "company": "Marena Beach Residences",
    "position": "Website Developer",
    "date": "Jul 2020 – Nov 2020",
    "location": "Dominican Republic",
    "skills": [
      "HTML",
      "JavaScript",
      "Node.js",
      "SQL"
    ],
    "description": [
      "Built responsive, SEO-optimized websites by translating designs into functional web pages using HTML, JavaScript, AJAX, and JSON.",
      "Integrated backend services with Node.js and SQL databases to support dynamic content.",
      "Delivered scalable and maintainable solutions aligned with business and marketing goals."
    ]
  },
  {
    "company": "Dominican Futures Youth Movement",
    "position": "Web Developer",
    "date": "Mar 2020 – May 2020",
    "location": "Dominican Republic",
    "skills": [
      "JavaScript",
      "React",
      "Express",
      "Bootstrap"
    ],
    "description": [
      "Developed a donation management system for people affected by COVID-19, contributing to a 25% increase in total donations.",
      "Improved usability and reliability, reducing donation process errors by 30% and raising user satisfaction by 40%."
    ]
  },
];

export const education = [
  {
    school: "Technological Institute of the Americas (ITLA)",
    title: "Software Technologist – Computer and Information Sciences",
    date: "2022",
    location: "Dominican Republic",
  },
];
