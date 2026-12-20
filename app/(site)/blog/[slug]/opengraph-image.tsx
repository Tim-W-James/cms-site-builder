import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { fetchPostParams } from "@/lib/pageParams";
import { shareImageUrl } from "@/lib/sanity/image";
import {
  fetchBranding,
  fetchPostMeta,
  fetchSettings,
} from "@/lib/sanity/queries";

export const alt = "Blog post preview";
export const size = ogImageSize;
export const contentType = "image/png";
export const generateStaticParams = fetchPostParams;

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const [settings, branding, post] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
    fetchPostMeta(slug),
  ]);
  const siteTitle = settings.title ?? "Title";
  return renderOgImage({
    title: post?.seo?.title ?? post?.title ?? siteTitle,
    description: post?.seo?.description ?? post?.excerpt,
    siteTitle,
    theme: branding.theme,
    imageUrl: shareImageUrl(
      post?.seo?.image ?? post?.coverImage ?? settings.shareImage,
    ),
  });
};
export default OpenGraphImage;
