import type { MetadataRoute } from "next";
import { squareImageUrl } from "@/lib/sanity/image";
import { fetchBranding, fetchSettings } from "@/lib/sanity/queries";
import { mainPalette, resolveTheme } from "@/lib/theme/resolveTheme";

/** Used when the site is added to a phone's home screen. */
const manifest = async (): Promise<MetadataRoute.Manifest> => {
  const [settings, branding] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
  ]);
  const { background } = mainPalette(resolveTheme(branding.theme));
  const name = settings.title ?? "Website";
  const icon = branding.favicon ?? branding.logo;
  return {
    name,
    short_name: name,
    start_url: "/",
    display: "standalone",
    background_color: background,
    theme_color: background,
    icons: [192, 512].flatMap((size) => {
      const src = squareImageUrl(icon, size);
      return src ? [{ src, sizes: `${size}x${size}`, type: "image/png" }] : [];
    }),
  };
};
export default manifest;
