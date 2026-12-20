import { countPages } from "@/lib/blog";
import { publishedFetchOptions } from "@/lib/sanity/live";
import {
  fetchPagePaths,
  fetchPostPaths,
  fetchPosts,
  fetchProjectPaths,
  fetchProjects,
} from "@/lib/sanity/queries";
import { listTags } from "@/lib/tags";
import { siteConfig } from "@/site.config";

/**
 * Cache Components requires at least one static param, so an empty list
 * yields a placeholder that 404s.
 */
const withPlaceholder = (paths: string[]) =>
  paths.length > 0 ? paths : ["__placeholder"];

/** Static params for `/[path]` routes (the page and its OG image). */
export const fetchPageParams = async () =>
  withPlaceholder(await fetchPagePaths()).map((path) => ({ path }));

/** Static params for `/blog/[slug]` routes. */
export const fetchPostParams = async () =>
  withPlaceholder(
    siteConfig.modules.blog.enabled ? await fetchPostPaths() : [],
  ).map((slug) => ({ slug }));

const fetchPublishedPosts = async () =>
  siteConfig.modules.blog.enabled ? fetchPosts(publishedFetchOptions) : [];

/** Static params for `/blog/page/[page]`, from the second page. */
export const fetchBlogPageParams = async () => {
  const pageCount = countPages(await fetchPublishedPosts());
  const laterPages = Array.from({ length: pageCount - 1 }, (_, index) =>
    String(index + 2),
  );
  return withPlaceholder(laterPages).map((page) => ({ page }));
};

/** Static params for `/blog/tags/[tag]` routes. */
export const fetchBlogTagParams = async () =>
  withPlaceholder(
    listTags(await fetchPublishedPosts()).map(({ slug }) => slug),
  ).map((tag) => ({ tag }));

/** Static params for `/projects/[slug]` routes. */
export const fetchProjectParams = async () =>
  withPlaceholder(
    siteConfig.modules.projects.enabled ? await fetchProjectPaths() : [],
  ).map((slug) => ({ slug }));

/** Static params for `/projects/tags/[tag]` routes. */
export const fetchProjectTagParams = async () =>
  withPlaceholder(
    siteConfig.modules.projects.enabled
      ? listTags(await fetchProjects(publishedFetchOptions)).map(
          ({ slug }) => slug,
        )
      : [],
  ).map((tag) => ({ tag }));
