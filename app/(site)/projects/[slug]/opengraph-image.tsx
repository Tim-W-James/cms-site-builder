import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { fetchProjectParams } from "@/lib/pageParams";
import { shareImageUrl } from "@/lib/sanity/image";
import {
  fetchBranding,
  fetchProjectMeta,
  fetchSettings,
} from "@/lib/sanity/queries";

export const alt = "Project preview";
export const size = ogImageSize;
export const contentType = "image/png";
export const generateStaticParams = fetchProjectParams;

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const [settings, branding, project] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
    fetchProjectMeta(slug),
  ]);
  const siteTitle = settings.title ?? "Title";
  return renderOgImage({
    title: project?.seo?.title ?? project?.title ?? siteTitle,
    description: project?.seo?.description ?? project?.summary,
    siteTitle,
    theme: branding.theme,
    imageUrl: shareImageUrl(
      project?.seo?.image ?? project?.coverImage ?? settings.shareImage,
    ),
  });
};
export default OpenGraphImage;
