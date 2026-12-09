import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { draftMode } from "next/headers";
import { Image } from "next-sanity/image";
import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import AlertBanner from "@/components/AlertBanner";
import Footer from "@/components/Footer";
import Navigation from "@/components/Nav";
import { publicEnv } from "@/lib/env/public";
import { getServerEnv } from "@/lib/env/server";
import { toNavEntries } from "@/lib/navigation";
import { squareImageUrl } from "@/lib/sanity/image";
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import { fetchNavigation, fetchSettings } from "@/lib/sanity/queries";
import { extractVerificationToken } from "@/lib/seo";
import { resolveTheme } from "@/lib/theme/resolveTheme";
import { themeColors, themeToCss } from "@/lib/theme/themeToCss";
import { siteConfig } from "@/site.config";
import { fontVariablesClassName } from "./fonts";

export const generateMetadata = async (): Promise<Metadata> => {
  const { siteUrl, allowIndexing } = getServerEnv();
  const settings = await fetchSettings();
  const icon = settings.favicon ?? settings.logo;
  return {
    metadataBase: new URL(siteUrl),
    icons: {
      icon: squareImageUrl(icon, 64) ?? "/favicon/favicon.ico",
      apple: squareImageUrl(icon, 180),
    },
    robots: allowIndexing ? undefined : { index: false, follow: false },
    verification: {
      google: extractVerificationToken(settings.googleSiteVerification),
    },
    // Lets feed readers find the blog from any page
    alternates: siteConfig.modules.blog.enabled
      ? { types: { "application/rss+xml": "/blog/rss.xml" } }
      : undefined,
  };
};

export const generateViewport = async (): Promise<Viewport> => {
  const { theme } = await fetchSettings();
  return { themeColor: themeColors(resolveTheme(theme)) };
};

const SiteLayout = async ({ children }: { children: ReactNode }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const perspective = isDraftMode ? "drafts" : "published";
  const [navigation, settings] = await Promise.all([
    fetchNavigation(perspective),
    fetchSettings(perspective),
  ]);
  const siteTitle = settings.title ?? "Title";

  return (
    <html className={fontVariablesClassName} lang={settings.language ?? "en"}>
      <head>
        {/* Applies the theme chosen in Settings; values are sanitised by resolveTheme */}
        <style>{themeToCss(resolveTheme(settings.theme))}</style>
      </head>
      <body className="flex min-h-screen flex-col">
        <header>
          {isDraftMode ? <AlertBanner /> : null}
          <Navigation
            brand={
              settings.logo?.asset ? (
                <Image
                  alt={siteTitle}
                  className="h-10 w-auto"
                  dataset={publicEnv.dataset}
                  // Width is derived from the asset's aspect ratio
                  height={40}
                  loading="eager"
                  projectId={publicEnv.projectId}
                  src={settings.logo}
                />
              ) : (
                siteTitle
              )
            }
            entries={toNavEntries(navigation)}
          />
        </header>
        <main className="grow">{children}</main>
        <Footer settings={settings} siteTitle={siteTitle} />
        <SanityLive includeDrafts={isDraftMode} waitFor={liveWaitFor} />
        {isDraftMode ? <VisualEditing /> : <SpeedInsights />}
      </body>
    </html>
  );
};
export default SiteLayout;
