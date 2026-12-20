import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import AlertBanner from "@/components/AlertBanner";
import Announcement from "@/components/Announcement";
import Footer from "@/components/Footer";
import Header from "@/components/navigation/Header";
import type { MenuLayout } from "@/components/navigation/Nav";
import TopLinks from "@/components/navigation/TopLinks";
import { getServerEnv } from "@/lib/env/server";
import { toTopLinks } from "@/lib/navigation";
import { squareImageUrl } from "@/lib/sanity/image";
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import {
  fetchAnnouncement,
  fetchNavigation,
  fetchSettings,
} from "@/lib/sanity/queries";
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

const columnClassName = "flex grow flex-col";

/**
 * Arranges the header, main content and footer. A side menu gets its own
 * column; a menu over the banner shares a grid cell with the main content, so
 * it overlaps without its height needing to be known.
 */
const frameClassNames: Partial<Record<MenuLayout, string>> = {
  side: `${columnClassName} lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto]`,
  hero: `${columnClassName} over-hero:grid over-hero:grid-cols-[minmax(0,1fr)] over-hero:grid-rows-[1fr_auto] over-hero:[&>footer]:row-start-2 over-hero:[&>main]:col-start-1 over-hero:[&>main]:row-start-1`,
};

const SiteLayout = async ({ children }: { children: ReactNode }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const perspective = isDraftMode ? "drafts" : "published";
  const [navigation, settings, announcement] = await Promise.all([
    fetchNavigation(perspective),
    fetchSettings(perspective),
    fetchAnnouncement(perspective),
  ]);
  const siteTitle = settings.title ?? "Title";
  const isMenuShown = !navigation.isHidden;
  const layout = (isMenuShown && navigation.layout) || "standard";
  const isMenuSticky = isMenuShown && navigation.isSticky;
  const hasTabBar = isMenuShown && navigation.smallScreenLayout === "tabs";

  return (
    <html
      // Keeps content scrolled to by keyboard or anchor clear of a sticky menu
      className={`${fontVariablesClassName} ${isMenuSticky ? "scroll-pt-32" : ""}`}
      lang={settings.language ?? "en"}
    >
      <head>
        {/* Applies the theme chosen in Settings; values are sanitised by resolveTheme */}
        <style>{themeToCss(resolveTheme(settings.theme))}</style>
      </head>
      <body
        // Leaves room for the fixed tab bar
        className={`flex min-h-screen flex-col ${hasTabBar ? "max-lg:pb-16" : ""}`}
      >
        {isDraftMode ? <AlertBanner /> : null}
        <Announcement announcement={announcement} isDraftMode={isDraftMode} />
        <TopLinks links={toTopLinks(navigation, settings)} />
        <div className={frameClassNames[layout] ?? columnClassName}>
          {isMenuShown ? (
            <Header
              layout={layout}
              navigation={navigation}
              settings={settings}
              siteTitle={siteTitle}
            />
          ) : null}
          <main className="grow">{children}</main>
          {settings.isFooterHidden ? null : (
            <Footer settings={settings} siteTitle={siteTitle} />
          )}
        </div>
        <SanityLive includeDrafts={isDraftMode} waitFor={liveWaitFor} />
        {isDraftMode ? <VisualEditing /> : <SpeedInsights />}
      </body>
    </html>
  );
};
export default SiteLayout;
