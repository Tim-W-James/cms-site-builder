import type { MetadataRoute } from "next";
import { getServerEnv } from "@/lib/env/server";
import { fetchSitemapEntries } from "@/lib/sanity/queries";

/** Lists the home page and every page not hidden from search engines. */
const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const { siteUrl } = getServerEnv();
  const { home, pages } = await fetchSitemapEntries();
  return [
    { url: new URL("/", siteUrl).href, lastModified: home?._updatedAt },
    ...pages.map(({ path, _updatedAt }) => ({
      url: new URL(`/${path}`, siteUrl).href,
      lastModified: _updatedAt,
    })),
  ];
};
export default sitemap;
