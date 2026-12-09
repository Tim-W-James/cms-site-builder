import type { MetadataRoute } from "next";
import { squareImageUrl } from "@/lib/sanity/image";
import { fetchSettings } from "@/lib/sanity/queries";
import { resolveTheme } from "@/lib/theme/resolveTheme";

/** Used when the site is added to a phone's home screen. */
const manifest = async (): Promise<MetadataRoute.Manifest> => {
  const settings = await fetchSettings();
  const { light } = resolveTheme(settings.theme);
  const name = settings.title ?? "Website";
  const icon = settings.favicon ?? settings.logo;
  return {
    name,
    short_name: name,
    start_url: "/",
    display: "standalone",
    background_color: light.background,
    theme_color: light.background,
    icons: [192, 512].flatMap((size) => {
      const src = squareImageUrl(icon, size);
      return src ? [{ src, sizes: `${size}x${size}`, type: "image/png" }] : [];
    }),
  };
};
export default manifest;
