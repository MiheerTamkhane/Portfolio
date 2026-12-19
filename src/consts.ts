import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Miheer",
  FULL_NAME: "Miheer Tamkhane",
  ROLE: "Full-Stack Software Engineer",
  EMAIL: "miheertamkhane@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Miheer Tamkhane — Full-Stack Software Engineer",
  DESCRIPTION:
    "Miheer Tamkhane is a full-stack software engineer with a strong frontend foundation in React and JavaScript, building data-heavy product interfaces and the APIs behind them.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "Articles on JavaScript, React and what I am learning across the stack.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done there.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Projects I have built: the problem, my role, the stack, and links to code and demos.",
};

/** Header navigation: the three tabs. */
export const NAV = [
  { href: "/blog", label: "Blog" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
] as const;

export const SOCIALS: Socials = [
  { NAME: "linkedin", LABEL: "LinkedIn", HREF: "https://www.linkedin.com/in/miheertamkhane/" },
  { NAME: "github", LABEL: "GitHub", HREF: "https://github.com/MiheerTamkhane" },
  { NAME: "email", LABEL: "Email", HREF: `mailto:${SITE.EMAIL}` },
];
