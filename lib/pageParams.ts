import { fetchPagePaths } from "@/lib/sanity/queries";

/**
 * Static params for `/[path]` routes (the page and its OG image). Cache
 * Components requires at least one param, so an empty CMS yields a
 * placeholder that 404s.
 */
export const fetchPageParams = async () => {
  const paths = await fetchPagePaths();
  return paths.length > 0
    ? paths.map(({ path }) => ({ path }))
    : [{ path: "__placeholder" }];
};
