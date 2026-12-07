import type { Metadata } from "next";
import type { Seo, Settings } from "@/lib/sanity/queries";

/**
 * Metadata for the home page (no `path`) or a page. Page titles are suffixed
 * with the website name; the home page uses its search title or the website
 * name alone.
 */
export const buildPageMetadata = ({
  settings,
  seo,
  pageTitle,
  path,
}: {
  settings: Settings;
  seo?: Seo | null;
  pageTitle?: string | null;
  path?: string;
}): Metadata => {
  const siteTitle = settings.title ?? "Title";
  const title =
    path === undefined
      ? (seo?.title ?? siteTitle)
      : `${seo?.title ?? pageTitle ?? siteTitle} | ${siteTitle}`;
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
      type: "website",
    },
    // Images come from the `opengraph-image` route files
    twitter: { card: "summary_large_image", title, description },
  };
};
