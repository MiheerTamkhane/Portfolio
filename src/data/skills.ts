/**
 * Technical toolkit, grouped by capability.
 *
 * `level` describes how I have used a skill. It is not a proficiency score:
 *  - "professional": used in paid work
 *  - "practical":    hands-on use in my own projects or smaller scopes at work
 *  - "exploring":    actively learning
 *
 * Only list what is true. Keep this file in sync with the work entries in
 * src/content/work/.
 */

export type SkillLevel = "professional" | "practical" | "exploring";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export type SkillGroup = {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
};

export const SKILL_LEVEL_LABEL: Record<SkillLevel, string> = {
  professional: "Professional",
  practical: "Hands-on",
  exploring: "Exploring",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary:
      "My foundation: product UIs that stay fast and readable when the data gets dense, from component design to framework migrations.",
    skills: [
      { name: "React", level: "professional" },
      { name: "JavaScript", level: "professional" },
      { name: "Redux / React-Redux", level: "professional" },
      { name: "Redux-Saga", level: "professional" },
      { name: "Material UI", level: "professional" },
      { name: "HTML & CSS", level: "professional" },
      { name: "REST API integration", level: "professional" },
      { name: "AngularJS → React migration", level: "professional" },
      { name: "TypeScript", level: "practical" },
      { name: "Redux Toolkit", level: "practical" },
      { name: "React Query", level: "practical" },
      { name: "Tailwind CSS", level: "practical" },
      { name: "Astro", level: "practical" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    summary:
      "Hands-on and growing: APIs, databases, and the server side of AI features.",
    skills: [
      { name: "Node.js", level: "practical" },
      { name: "SQL", level: "practical" },
      { name: "PostgreSQL", level: "practical" },
      { name: "REST APIs", level: "practical" },
      { name: "MongoDB", level: "practical" },
      { name: "MCP Server", level: "practical" },
      { name: "HITL (Human in the Loop)", level: "practical" },
    ],
  },
  {
    id: "fundamentals",
    title: "Fundamentals & Practices",
    summary: "The groundwork behind the code, and the habits that keep it fast and dependable.",
    skills: [
      { name: "Data Structures & Algorithms", level: "practical" },
      { name: "Performance Optimization", level: "practical" },
      { name: "Reliability Engineering", level: "practical" },
      { name: "System Design", level: "exploring" },
    ],
  },
  {
    id: "practices",
    title: "AI & Tools",
    summary: "The tools I build and ship with day to day.",
    skills: [
      { name: "Git", level: "professional" },
      { name: "Claude Code", level: "professional" },
      { name: "Jira", level: "professional" },
      { name: "GitHub Actions", level: "practical" },
      { name: "GitHub Copilot", level: "practical" },
      { name: "Cursor", level: "practical" },
      { name: "Postman", level: "practical" },
    ],
  },
];
