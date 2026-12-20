import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { fetchPageParams } from "@/lib/pageParams";
import { shareImageUrl } from "@/lib/sanity/image";
import {
  fetchBranding,
  fetchPageMeta,
  fetchSettings,
} from "@/lib/sanity/queries";

export const alt = "Page preview";
export const size = ogImageSize;
export const contentType = "image/png";
export const generateStaticParams = fetchPageParams;

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ path: string }>;
}) => {
  const { path } = await params;
  const [settings, branding, pageMeta] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
    fetchPageMeta(path),
  ]);
  const siteTitle = settings.title ?? "Title";
  return renderOgImage({
    title: pageMeta?.seo?.title ?? pageMeta?.title ?? siteTitle,
    description: pageMeta?.seo?.description ?? settings.description,
    siteTitle,
    theme: branding.theme,
    imageUrl: shareImageUrl(pageMeta?.seo?.image ?? settings.shareImage),
  });
};
export default OpenGraphImage;
