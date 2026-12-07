import { ogImageSize, renderOgImage } from "@/lib/ogImage";
import { fetchSettings } from "@/lib/sanity/queries";

export const alt = "Site preview";
export const size = ogImageSize;
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const { title, description } = await fetchSettings();
  const siteTitle = title ?? "Title";
  return renderOgImage({ title: siteTitle, description, siteTitle });
};
export default OpenGraphImage;
