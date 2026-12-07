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
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import { fetchNavigation, fetchSettings } from "@/lib/sanity/queries";

const { siteUrl, allowIndexing } = getServerEnv();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  manifest: "/favicon/site.webmanifest",
  icons: { icon: "/favicon/favicon.ico" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#000",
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
    <html lang="en">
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
