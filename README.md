# Miheer Tamkhane — Portfolio

Personal portfolio and blog for [Miheer Tamkhane](https://github.com/MiheerTamkhane), a frontend-focused software developer.

Built with [Astro](https://astro.build), Tailwind CSS, and TypeScript.

## Features

- Blog, work experience, and projects
- Markdown / MDX content collections
- Light and dark theme
- RSS feed and sitemap
- Responsive, accessible layout

## Getting started

```bash
npm install
npm run dev
```

Dev server runs at `http://localhost:4321`.

## Commands

| Command                   | Action                                      |
| :------------------------ | :------------------------------------------ |
| `npm install`             | Install dependencies                        |
| `npm run dev`             | Start local dev server                      |
| `npm run build`           | Build production site to `./dist/`          |
| `npm run preview`         | Preview the production build locally        |
| `npm run lint`            | Run ESLint                                  |
| `npm run lint:fix`        | Auto-fix ESLint issues                      |

## Project structure

```
src/
  components/   UI components
  content/      Blog, projects, and work (Markdown/MDX)
  layouts/      Page layouts
  pages/        Routes
  styles/       Global CSS
public/         Static assets
```

Site metadata and social links live in `src/consts.ts`. When you deploy, set `site` in `astro.config.mjs` to your production URL (needed for sitemap and canonical links).

## Content

- **Blog** — `src/content/blog/`
- **Projects** — `src/content/projects/`
- **Work** — `src/content/work/`

## License

MIT
