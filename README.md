# Miheer Tamkhane — Portfolio

Personal portfolio and blog of [Miheer Tamkhane](https://github.com/MiheerTamkhane), full-stack software engineer.

A portfolio and blog with SPA-style navigation, built with [Astro](https://astro.build) 7, Tailwind CSS 4 and TypeScript.
It ships static HTML and about 17 KB of JavaScript, and it's structured so a backend can be added later
without a rewrite (see [docs/BACKEND.md](docs/BACKEND.md)).

## Getting started

Requires Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
```

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check (`astro check`) and build to `./dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` / `lint:fix` | ESLint |
| `node scripts/generate-og-image.mjs` | Regenerate the social-sharing image `public/og.png` |

## How it's built

- **Pages.** Home (`/`) gives the short version: intro (with an inline link to `/work`), latest posts, the full toolkit and featured projects. The three tabs carry the detail:
  `/blog` (all posts with dates, reading time and tags), `/work` (full experience timeline)
  and `/projects` (problem, role, technical detail, stack and links for each project).
- **SPA-style navigation.** Astro's `<ClientRouter />` swaps pages without a full reload, and links
  prefetch on hover. Every URL is still a real, static page.
- **Minimal JavaScript.** `src/scripts/site.ts` handles the theme toggle, the staggered fade-in, "Back to top"
  and the page-load time. All of it is optional: the site works with JavaScript off.
- **Fonts.** Inter (variable) for the UI and Lora for blog paragraphs, both self-hosted via Fontsource.

## Where things live

```
src/
  components/      Header, Footer, Toolkit, ArrowCard, Link, BackToPrev, BackToTop, ...
    ui/            ProjectCard, SocialLinks
  content/         Markdown: blog/, projects/, work/
  content.config.ts  Collection schemas (validated at build time)
  data/            skills.ts (toolkit), profile.ts (home page intro)
  lib/data/        Data access layer: the seam for a future backend
  lib/api/         API client for the future backend
  pages/           index, blog/, work/, projects/, rss.xml, robots.txt
  scripts/site.ts  All client-side JS
  consts.ts        Name, email, social links, navigation
docs/
  BLOG.md          How to write a post
  BACKEND.md       How to add the backend
```

## Editing content

- **Blog post**: see [docs/BLOG.md](docs/BLOG.md).
- **Project**: add `src/content/projects/<slug>/index.md`. Set `featured: true` plus `problem`,
  `contribution`, `highlight` and `stack` for the detailed card on `/projects`. Featured projects come first and appear on the home page.
- **Job**: add `src/content/work/<company>.md` (`company`, `role`, `dateStart`, `dateEnd`).
- **Toolkit** (home page): `src/data/skills.ts`. **Home page intro**: `src/data/profile.ts`.

## License

MIT
