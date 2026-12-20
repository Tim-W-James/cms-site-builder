import { readFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { ImageResponse } from "next/og";
import {
  mainPalette,
  resolveTheme,
  type ThemeInput,
} from "@/lib/theme/resolveTheme";
import { primaryForeground } from "@/lib/theme/themeToCss";

export const ogImageSize = { width: 1200, height: 630 };

const fontData = readFile(join(process.cwd(), "assets/fonts/Inter-Bold.woff"));

const imageOptions = async () => ({
  ...ogImageSize,
  fonts: [{ name: "Inter", data: await fontData, weight: 700 as const }],
});

/**
 * Renders the Open Graph card: an uploaded share image when there is one,
 * otherwise the page title, description and site name on the brand colour.
 */
export const renderOgImage = async ({
  title,
  description,
  siteTitle,
  imageUrl,
  theme,
}: {
  title: string;
  description?: string | null;
  siteTitle: string;
  imageUrl?: string;
  theme: ThemeInput;
}) => {
  const palette = mainPalette(resolveTheme(theme));
  return imageUrl
    ? new ImageResponse(
        // biome-ignore lint/performance/noImgElement: rendered to PNG by Satori, not the browser
        <img
          alt=""
          height={ogImageSize.height}
          src={imageUrl}
          width={ogImageSize.width}
        />,
        await imageOptions(),
      )
    : new ImageResponse(
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: 80,
            background: palette.primary,
            color: primaryForeground(palette),
            fontFamily: "Inter",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ fontSize: 72, lineHeight: 1.1 }}>{title}</div>
            {description ? (
              <div style={{ fontSize: 32, opacity: 0.75 }}>{description}</div>
            ) : null}
          </div>
          <div style={{ fontSize: 28, opacity: 0.6 }}>{siteTitle}</div>
        </div>,
        await imageOptions(),
      );
};
