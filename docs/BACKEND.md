# Adding a backend

The site is fully static today, but it's built so a backend can be added
**without rewriting the frontend**. This document covers what's already in place and
how to switch it on.

## What is already in place

| Piece | Where | Purpose |
| --- | --- | --- |
| Data access layer | `src/lib/data/index.ts` | Every page and section gets its data through async functions such as `getProjects()` and `getPosts()`. Swap an implementation to call the API and the UI stays the same. |
| API client | `src/lib/api/client.ts` | `apiFetch<T>()` with one base URL, JSON handling and a typed `ApiError`. |
| Typed env | `astro.config.mjs` → `env.schema` | `PUBLIC_API_BASE_URL` (default `/api`), validated at build time. See `.env.example`. |
| Reserved route space | `/api/*` | No page uses it. Keep it free for endpoints. |
| Contact | `src/components/Footer.astro`, `src/components/ui/SocialLinks.astro` | Email and profile links today. A contact form island can post to `/api/contact` via `apiFetch()`, with the email link as the no-JS fallback. |
| Progressive enhancement | `src/scripts/site.ts` | All JS is optional, so server-rendered pages need no client changes. |

## Option A: endpoints inside this Astro project (recommended to start)

Astro serves API routes and on-demand pages from the same codebase.

1. **Add a server adapter**, for example Node (works on Cloud Run, Render, Fly, a VPS):

   ```bash
   npx astro add node
   ```

   Keep `output: "static"`. Pages stay pre-rendered unless you opt them out.

2. **Create endpoints** in `src/pages/api/`. Opt each one out of pre-rendering:

   ```ts
   // src/pages/api/contact.ts
   import type { APIRoute } from "astro";
   import { z } from "astro/zod";

   export const prerender = false;

   const Body = z.object({ name: z.string().min(1), email: z.email(), message: z.string().min(1) });

   export const POST: APIRoute = async ({ request }) => {
     const parsed = Body.safeParse(await request.json());
     if (!parsed.success) return Response.json({ error: "Invalid input" }, { status: 400 });
     // ...save to the database / send an email
     return Response.json({ ok: true }, { status: 201 });
   };
   ```

   For form-style server functions with built-in validation, Astro **Actions**
   (`src/actions/index.ts`) are a good alternative.

3. **Make a page dynamic only where needed** with `export const prerender = false;`.

4. **Secrets** go in `astro.config.mjs` → `env.schema` as
   `envField.string({ context: "server", access: "secret" })` and are read from
   `astro:env/server`. They never reach the browser.

5. **Database**: use any Node library, such as `pg` or Drizzle for PostgreSQL. Put it in
   `src/lib/server/` and import it only from endpoints and actions.

## Option B: a separate API service

If the backend grows into its own service (NestJS, Express, Go…), keep this site
static and point the client at it:

```bash
PUBLIC_API_BASE_URL=https://api.example.com
```

Allow the site's origin in the API's CORS settings.

## Hosting on Firebase

Firebase Hosting serves static files. To route `/api/**` to a backend, add a
rewrite to `firebase.json`, either to a Cloud Function or a Cloud Run service:

```json
{
  "hosting": {
    "site": "miheer",
    "public": "dist",
    "rewrites": [
      { "source": "/api/**", "run": { "serviceId": "portfolio-api", "region": "asia-south1" } }
    ]
  }
}
```

With Option A, deploy the server build (`dist/server/`) to Cloud Run and keep
serving `dist/client/` from Hosting, or run the whole Astro server on Cloud Run.

> Don't add the rewrite until the service exists, or `/api/**` requests will fail.

## Moving content to the backend later

To serve projects (for example) from a database instead of Markdown, change only
`getProjects()` in `src/lib/data/index.ts` to call `apiFetch()`. Keep the
return type the same. If the content must update without a rebuild, set
`export const prerender = false` on the pages that use it.
