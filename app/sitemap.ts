import type { MetadataRoute } from "next";
import { getServerEnv } from "@/lib/env/server";
import { documentHref } from "@/lib/routes";
import { fetchSitemapEntries } from "@/lib/sanity/queries";
import { siteConfig } from "@/site.config";

const { blog, projects } = siteConfig.modules;

const isEnabledType: Record<string, boolean> = {
  page: true,
  post: blog.enabled,
  project: projects.enabled,
};

/** Lists the home page and every document not hidden from search engines. */
const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const { siteUrl } = getServerEnv();
  const { home, documents } = await fetchSitemapEntries();
  const moduleIndexes = [
    ...(blog.enabled ? ["/blog"] : []),
    ...(projects.enabled ? ["/projects"] : []),
  ];
  return [
    { url: new URL("/", siteUrl).href, lastModified: home?._updatedAt },
    ...moduleIndexes.map((href) => ({ url: new URL(href, siteUrl).href })),
    ...documents.flatMap(({ _type, path, _updatedAt }) => {
      const href = isEnabledType[_type] ? documentHref(_type, path) : undefined;
      return href
        ? [{ url: new URL(href, siteUrl).href, lastModified: _updatedAt }]
        : [];
    }),
  ];
};
export default sitemap;
