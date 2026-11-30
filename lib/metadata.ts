import type { Metadata } from "next";
import type { PageMeta, Settings } from "@/lib/sanity/queries";

export const buildPageMetadata = ({
  settings,
  pageMeta,
  path,
}: {
  settings: Settings;
  pageMeta?: PageMeta | null;
  path?: string;
}): Metadata => {
  const siteTitle = settings.title ?? "Title";
  const title = pageMeta?.title
    ? `${pageMeta.title} | ${siteTitle}`
    : siteTitle;
  const description =
    pageMeta?.description ?? settings.description ?? "Description";
  const canonical = path ? `/${path}` : "/";

  return {
    title,
    description,
    alternates: { canonical },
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
