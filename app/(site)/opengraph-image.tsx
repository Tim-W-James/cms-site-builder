import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { shareImageUrl } from "@/lib/sanity/image";
import { fetchHomeMeta, fetchSettings } from "@/lib/sanity/queries";

export const alt = "Site preview";
export const size = ogImageSize;
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const [settings, homeMeta] = await Promise.all([
    fetchSettings(),
    fetchHomeMeta(),
  ]);
  const siteTitle = settings.title ?? "Title";
  return renderOgImage({
    title: homeMeta?.seo?.title ?? siteTitle,
    description: homeMeta?.seo?.description ?? settings.description,
    siteTitle,
    theme: settings.theme,
    imageUrl: shareImageUrl(homeMeta?.seo?.image ?? settings.shareImage),
  });
};
export default OpenGraphImage;
