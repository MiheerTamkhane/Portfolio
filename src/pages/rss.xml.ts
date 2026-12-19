import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "@lib/data";
import { BLOG, SITE } from "@consts";

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: `${SITE.FULL_NAME} — ${BLOG.TITLE}`,
    description: BLOG.DESCRIPTION,
    site: context.site ?? "https://miheer.web.app",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
    })),
  });
}
