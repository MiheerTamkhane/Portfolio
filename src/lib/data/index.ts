/**
 * Data access layer: the single seam between UI and content.
 *
 * Every page gets its data from these async functions, never from
 * `astro:content` or `src/data/*` directly. Today they read Markdown and local
 * modules at build time. When the backend exists, swap an implementation to
 * call `apiFetch()` (src/lib/api/client.ts) and the UI does not change.
 *
 * Keep the return types stable: they are the contract the UI depends on.
 */
import { getCollection, render, type CollectionEntry } from "astro:content";
import { SKILL_GROUPS, type SkillGroup } from "@data/skills";

export type Post = CollectionEntry<"blog">;
export type Project = CollectionEntry<"projects">;
export type WorkEntry = CollectionEntry<"work">;

const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

/** Published blog posts, newest first. */
export async function getPosts(limit?: number): Promise<Post[]> {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(byDateDesc);
  return limit ? posts.slice(0, limit) : posts;
}

/** Published projects: featured first (by `order`), then the rest by date. */
export async function getProjects(limit?: number): Promise<Project[]> {
  const all = (await getCollection("projects", ({ data }) => !data.draft)).sort(byDateDesc);
  const featured = all.filter((p) => p.data.featured).sort((a, b) => a.data.order - b.data.order);
  const rest = all.filter((p) => !p.data.featured);
  const ordered = [...featured, ...rest];
  return limit ? ordered.slice(0, limit) : ordered;
}

/** Work history, most recent first, with its Markdown body ready to render. */
export async function getExperience(limit?: number) {
  const entries = (await getCollection("work")).sort(
    (a, b) => b.data.dateStart.valueOf() - a.data.dateStart.valueOf(),
  );
  const selected = limit ? entries.slice(0, limit) : entries;
  return Promise.all(
    selected.map(async (entry) => ({
      ...entry,
      Content: (await render(entry)).Content,
    })),
  );
}

export async function getSkillGroups(): Promise<SkillGroup[]> {
  return SKILL_GROUPS;
}
