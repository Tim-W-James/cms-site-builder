import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import AlertBanner from "@/components/AlertBanner";
import Announcement from "@/components/Announcement";
import ColorModeToggle from "@/components/ColorModeToggle";
import Footer from "@/components/Footer";
import InlineScript from "@/components/InlineScript";
import Header from "@/components/navigation/Header";
import type { MenuLayout } from "@/components/navigation/Nav";
import RouteFocus from "@/components/navigation/RouteFocus";
import TopLinks from "@/components/navigation/TopLinks";
import { getServerEnv } from "@/lib/env/server";
import { mainContentId } from "@/lib/mainContent";
import { toTopLinks } from "@/lib/navigation";
import { squareImageUrl } from "@/lib/sanity/image";
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import {
  fetchAnnouncement,
  fetchBranding,
  fetchNavigation,
  fetchSettings,
} from "@/lib/sanity/queries";
import { extractVerificationToken } from "@/lib/seo";
import { colorModeScript } from "@/lib/theme/colorModeScript";
import { resolveTheme } from "@/lib/theme/resolveTheme";
import { themeColors, themeToCss } from "@/lib/theme/themeToCss";
import { siteConfig } from "@/site.config";
import { fontVariablesClassName } from "./fonts";

export const generateMetadata = async (): Promise<Metadata> => {
  const { siteUrl, allowIndexing } = getServerEnv();
  const [settings, branding] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
  ]);
  const icon = branding.favicon ?? branding.logo;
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
  const { theme } = await fetchBranding();
  return { themeColor: themeColors(resolveTheme(theme)) };
};

const columnClassName = "flex grow flex-col";

/**
 * Arranges the header beside, above or over the rest of the page. A side menu
 * gets its own column; a menu over the banner shares a grid cell with the
 * page, so it overlaps without its height needing to be known.
 */
const frameClassNames = {
  side: `${columnClassName} lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]`,
  overBanner: `${columnClassName} [--menu-overlap:4rem] over-hero:grid over-hero:grid-cols-[minmax(0,1fr)] over-hero:*:col-start-1 over-hero:*:row-start-1`,
};

const frameClassName = (layout: MenuLayout, isMenuOverBanner: boolean) => {
  if (layout === "side") {
    return frameClassNames.side;
  }
  return isMenuOverBanner ? frameClassNames.overBanner : columnClassName;
};

/** Keeps content scrolled to by keyboard or anchor clear of a sticky menu, footer or tab bar. */
const scrollPaddingClassName = ({
  isMenuSticky,
  isFooterSticky,
  hasTabBar,
}: Record<"isMenuSticky" | "isFooterSticky" | "hasTabBar", boolean | null>) =>
  [
    isMenuSticky ? "scroll-pt-32" : "",
    isFooterSticky ? "lg:scroll-pb-32" : "",
    hasTabBar ? "max-lg:scroll-pb-20" : "",
  ].join(" ");

/**
 * Roughly how much of the first screen each row around the page takes up, for
 * `min-h-first-screen`. A menu over the banner is part of the banner's height.
 */
const firstScreenClassName = ({
  isDraftMode,
  hasTopLinks,
  isMenuAbove,
  isFooterSticky,
  hasTabBar,
}: Record<
  | "isDraftMode"
  | "hasTopLinks"
  | "isMenuAbove"
  | "isFooterSticky"
  | "hasTabBar",
  boolean | null
>) =>
  [
    // Matches `announcementElementId`; it's hidden or removed once closed
    "has-[#announcement:not([hidden])]:[--announcement-height:2.75rem]",
    isDraftMode ? "[--preview-banner-height:2.25rem]" : "",
    hasTopLinks ? "[--top-links-height:2.25rem]" : "",
    isMenuAbove ? "[--header-height:4rem]" : "",
    isFooterSticky ? "lg:[--screen-bottom-height:4.75rem]" : "",
    hasTabBar ? "max-lg:[--screen-bottom-height:4rem]" : "",
  ].join(" ");

const SiteLayout = async ({ children }: { children: ReactNode }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const perspective = isDraftMode ? "drafts" : "published";
  const [navigation, settings, branding, announcement] = await Promise.all([
    fetchNavigation(perspective),
    fetchSettings(perspective),
    fetchBranding(perspective),
    fetchAnnouncement(perspective),
  ]);
  const siteTitle = settings.title ?? "Title";
  const theme = resolveTheme(branding.theme);
  const topLinks = toTopLinks(navigation, settings);
  const isMenuShown = !navigation.isHidden;
  const layout = (isMenuShown && navigation.layout) || "standard";
  const isMenuAcrossTop = isMenuShown && layout !== "side";
  const isMenuOverBanner = isMenuAcrossTop && navigation.isOverBanner === true;
  const isMenuSticky = isMenuShown && navigation.isSticky;
  const hasTabBar = isMenuShown && navigation.smallScreenLayout === "tabs";
  const isFooterShown = !settings.isFooterHidden;
  const isFooterSticky = isFooterShown && settings.isFooterSticky;

  return (
    <html
      className={`${fontVariablesClassName} ${scrollPaddingClassName({ isMenuSticky, isFooterSticky, hasTabBar })}`}
      data-color-mode={theme.colorMode}
      lang={settings.language ?? "en"}
      // The inline script may change the colour mode before React loads
      suppressHydrationWarning
    >
      <head>
        {/* Applies the theme chosen in Branding; values are sanitised by resolveTheme */}
        <style>{themeToCss(theme)}</style>
        {/* Previews always start in the mode being edited */}
        {theme.hasModeToggle && !isDraftMode ? (
          <InlineScript script={colorModeScript} />
        ) : null}
      </head>
      <body
        // Leaves room for the fixed tab bar
        className={`flex min-h-screen flex-col ${hasTabBar ? "max-lg:pb-16" : ""} ${navigation.isFullWidth ? "[--frame-width:none]" : ""} ${firstScreenClassName({ isDraftMode, hasTopLinks: topLinks.length > 0, isMenuAbove: isMenuAcrossTop && !isMenuOverBanner, isFooterSticky, hasTabBar })}`}
      >
        <a
          className="surface-default sr-only z-50 rounded-md font-semibold shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2"
          href={`#${mainContentId}`}
        >
          Skip to content
        </a>
        <RouteFocus />
        {isDraftMode ? <AlertBanner /> : null}
        <Announcement announcement={announcement} isDraftMode={isDraftMode} />
        <TopLinks links={topLinks} />
        <div className={frameClassName(layout, isMenuOverBanner)}>
          {isMenuShown ? (
            <Header
              hasModeToggle={theme.hasModeToggle}
              isOverBanner={isMenuOverBanner}
              layout={layout}
              logo={branding.logo}
              navigation={navigation}
              siteTitle={siteTitle}
            />
          ) : null}
          {/* One column, as a sticky footer can't leave a grid cell of its own */}
          <div className={columnClassName}>
            {/* Focusable by script and the skip link, but not by tabbing */}
            <main
              className="grow outline-none"
              id={mainContentId}
              tabIndex={-1}
            >
              {children}
            </main>
            {isFooterShown ? (
              <Footer settings={settings} siteTitle={siteTitle} />
            ) : null}
          </div>
        </div>
        {theme.hasModeToggle && !isMenuShown ? (
          <ColorModeToggle
            className={`fixed right-4 z-30 border bg-background shadow-lg bottom-4 ${isFooterSticky ? "lg:top-4 lg:bottom-auto" : ""}`}
          />
        ) : null}
        <SanityLive includeDrafts={isDraftMode} waitFor={liveWaitFor} />
        {/* Editors' previews aren't counted as visits */}
        {isDraftMode ? (
          <VisualEditing />
        ) : (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
};
export default SiteLayout;
