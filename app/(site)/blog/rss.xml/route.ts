import { getServerEnv } from "@/lib/env/server";
import { documentHref } from "@/lib/routes";
import { buildRssFeed } from "@/lib/rss";
import { publishedFetchOptions } from "@/lib/sanity/live";
import { fetchPosts, fetchSettings } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog } = siteConfig.modules;

/** The blog's RSS feed, for feed readers and email newsletter tools. */
export const GET = async () => {
  if (!blog.enabled) {
    return new Response("Not found", { status: 404 });
  }

  const { siteUrl } = getServerEnv();
  const [settings, posts] = await Promise.all([
    fetchSettings(),
    fetchPosts(publishedFetchOptions),
  ]);
  const feed = buildRssFeed({
    title: settings.title ? `${blog.title} | ${settings.title}` : blog.title,
    description: blog.description,
    siteUrl: new URL("/blog", siteUrl).href,
    feedUrl: new URL("/blog/rss.xml", siteUrl).href,
    items: posts.flatMap((post) => {
      const href = documentHref(post._type, post.path);
      return href && post.title && post.publishedAt
        ? [
            {
              title: post.title,
              url: new URL(href, siteUrl).href,
              publishedAt: post.publishedAt,
              description: post.summary,
            },
          ]
        : [];
    }),
  });
  return new Response(feed, {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
};
