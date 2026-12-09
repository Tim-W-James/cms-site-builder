import {
  fetchPagePaths,
  fetchPostPaths,
  fetchProjectPaths,
} from "@/lib/sanity/queries";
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

/** Static params for `/projects/[slug]` routes. */
export const fetchProjectParams = async () =>
  withPlaceholder(
    siteConfig.modules.projects.enabled ? await fetchProjectPaths() : [],
  ).map((slug) => ({ slug }));
