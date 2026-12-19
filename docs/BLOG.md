# Writing a blog post

Posts are Markdown files. There's no CMS and no database: add a file, commit, and
it's published on the next build.

## Steps

1. Create a folder in `src/content/blog/`. **The folder name becomes the URL.**

   ```
   src/content/blog/my-new-post/index.md   →   /blog/my-new-post
   ```

2. Add frontmatter and write the post in normal Markdown:

   ~~~md
   ---
   title: "Debouncing search in React"
   description: "Why the naive version fires too many requests, and a small hook that fixes it."
   date: "2026-12-20"
   tags: ["react", "performance"]
   ---

   ## The problem

   Normal **Markdown** from here on: headings, lists, links, `code`, images…

   ```js
   const debounced = useDebounce(query, 300);
   ```
   ~~~

3. Preview it with `npm run dev` at <http://localhost:4321/blog/my-new-post>.
4. Commit and push to `develop`. GitHub Actions builds and deploys it.

## Frontmatter fields

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Shown as the page `<h1>` and in the browser tab. Don't repeat it as a `#` heading in the body. Start body headings at `##`. |
| `description` | yes | One or two sentences. Used in lists, search results and social cards. |
| `date` | yes | Publish date, e.g. `"2026-12-20"`. |
| `updatedDate` | no | Shown as "Updated …" when set. |
| `tags` | no | e.g. `["javascript", "backend"]`. |
| `cover` | no | Path to an image **next to the post**, e.g. `"./cover.png"`. Astro optimises it. |
| `coverAlt` | with `cover` | Describe the image for screen readers. |
| `draft` | no | `true` hides the post everywhere. |

The build validates frontmatter (`src/content.config.ts`). A missing or invalid
field fails the build with a clear error instead of publishing a broken page.

## Where posts appear

- `/blog`: every published post, grouped by year
- `/blog/<folder-name>`: the post itself
- Home page "Latest posts": the 3 newest
- `/rss.xml` and the sitemap: updated automatically
