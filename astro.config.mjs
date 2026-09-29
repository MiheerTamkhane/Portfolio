import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  // Used for sitemap & canonical links — update when you deploy
  site: "https://miheertamkhane.vercel.app",
  integrations: [mdx(), sitemap(), tailwind()],
  devToolbar: {
    enabled: false
  }
});

