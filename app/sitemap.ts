import type { MetadataRoute } from "next";
import { getServerEnv } from "@/lib/env/server";
import { fetchPagePaths } from "@/lib/sanity/queries";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const pages = await fetchPagePaths();
  return [
    { url: new URL("/", getServerEnv().siteUrl).href },
    ...pages.map(({ path, _updatedAt }) => ({
      url: new URL(`/${path}`, getServerEnv().siteUrl).href,
      lastModified: _updatedAt,
    })),
  ];
};
export default sitemap;
