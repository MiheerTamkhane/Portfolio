import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Content collections — Markdown files on disk, validated at build time.
 *
 * Components never read these directly: they go through the async accessors in
 * `src/lib/data/`, so the source can later move to the backend API without
 * touching any UI.
 */

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      /** Publish date. */
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().optional(),
    }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    /** A date, or a string such as "current". */
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    /** Shown in the "Selected work" section of the home page. */
    featured: z.boolean().default(false),
    /** Lower numbers appear first among featured projects. */
    order: z.number().default(99),
    /** The problem or use case, in one or two sentences. */
    problem: z.string().optional(),
    /** What I did on the project. */
    contribution: z.string().optional(),
    /** One meaningful technical detail or challenge. */
    highlight: z.string().optional(),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, work, projects };
