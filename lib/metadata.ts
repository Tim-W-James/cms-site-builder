import type { Metadata } from "next";
import type { Seo, Settings } from "@/lib/sanity/queries";
import { documentTitle } from "@/lib/seo";

/**
 * Metadata for the home page (no `path`), a page, post or project, where
 * `path` is the address without a leading slash, e.g. `blog/hello`. Titles
 * are suffixed with the website name, except the home page's.
 */
export const buildPageMetadata = ({
  settings,
  seo,
  pageTitle,
  path,
  publishedTime,
}: {
  settings: Settings;
  seo?: Seo | null;
  pageTitle?: string | null;
  path?: string;
  /** Marks the page as an article, e.g. a blog post. */
  publishedTime?: string | null;
}): Metadata => {
  const siteTitle = settings.title ?? "Title";
  const title = documentTitle({
    siteTitle,
    seoTitle: seo?.title,
    pageTitle,
    isHome: path === undefined,
  });
  const description = seo?.description ?? settings.description ?? "Description";
  const canonical = path ? `/${path}` : "/";

  return {
    title,
    description,
    alternates: { canonical },
    robots: seo?.noIndex ? { index: false } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteTitle,
      ...(publishedTime
        ? { type: "article", publishedTime }
        : { type: "website" }),
    },
    // Images come from the `opengraph-image` route files
    twitter: { card: "summary_large_image", title, description },
  };
};
