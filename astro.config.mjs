// @ts-check
import { defineConfig, envField } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production URL — used for canonical links, Open Graph URLs, RSS and the sitemap.
  site: "https://miheer.web.app",

  // Static today. When the backend lands, add a server adapter (e.g. @astrojs/node)
  // and opt individual routes into on-demand rendering with `export const prerender = false`.
  // Everything else stays pre-rendered. See docs/BACKEND.md.
  output: "static",

  // Keep classic whitespace collapsing so inline elements keep their spaces.
  compressHTML: true,

  integrations: [mdx(), sitemap()],

  // Links are prefetched on hover/focus so client-side navigation feels instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },

  // Typed, validated environment variables. Nothing is required for the static build.
  env: {
    schema: {
      PUBLIC_API_BASE_URL: envField.string({
        context: "client",
        access: "public",
        optional: true,
        default: "/api",
      }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  devToolbar: {
    enabled: false,
  },
});
