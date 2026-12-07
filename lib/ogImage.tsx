import { readFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };

const fontData = readFile(join(process.cwd(), "assets/fonts/Inter-Bold.woff"));

/** Renders the shared Open Graph card: page title, description and site name. */
export const renderOgImage = async ({
  title,
  description,
  siteTitle,
}: {
  title: string;
  description?: string | null;
  siteTitle: string;
}) =>
  new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#000",
        color: "#fff",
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
    {
      ...ogImageSize,
      fonts: [{ name: "Inter", data: await fontData, weight: 700 }],
    },
  );
