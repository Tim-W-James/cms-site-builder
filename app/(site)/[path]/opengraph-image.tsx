import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { fetchPageParams } from "@/lib/pageParams";
import { shareImageUrl } from "@/lib/sanity/image";
import { fetchPageMeta, fetchSettings } from "@/lib/sanity/queries";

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
  const [settings, pageMeta] = await Promise.all([
    fetchSettings(),
    fetchPageMeta(path),
  ]);
  const siteTitle = settings.title ?? "Title";
  return renderOgImage({
    title: pageMeta?.seo?.title ?? pageMeta?.title ?? siteTitle,
    description: pageMeta?.seo?.description ?? settings.description,
    siteTitle,
    theme: settings.theme,
    imageUrl: shareImageUrl(pageMeta?.seo?.image ?? settings.shareImage),
  });
};
export default OpenGraphImage;
