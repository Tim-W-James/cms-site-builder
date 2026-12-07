import { SpeedInsights } from "@vercel/speed-insights/next";
import { draftMode } from "next/headers";
import { Image } from "next-sanity/image";
import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import AlertBanner from "@/components/AlertBanner";
import Footer from "@/components/Footer";
import Navigation from "@/components/Nav";
import { publicEnv } from "@/lib/env/public";
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import { fetchRoutes, fetchSettings } from "@/lib/sanity/queries";

const SiteLayout = async ({ children }: { children: ReactNode }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const perspective = isDraftMode ? "drafts" : "published";
  const [routes, settings] = await Promise.all([
    fetchRoutes(perspective),
    fetchSettings(perspective),
  ]);
  const siteTitle = settings.title ?? "Title";

  return (
    <div className="d-flex min-vh-100 flex-column">
      <header>
        {isDraftMode ? <AlertBanner /> : null}
        <Navigation
          brand={
            settings.brandLogo?.asset ? (
              <Image
                alt={siteTitle}
                dataset={publicEnv.dataset}
                // Width is derived from the asset's aspect ratio
                height={40}
                loading="eager"
                projectId={publicEnv.projectId}
                src={settings.brandLogo}
              />
            ) : (
              siteTitle
            )
          }
          routes={routes}
        />
      </header>
      <main className="flex-grow-1">{children}</main>
      <Footer footerText={settings.footerText} siteTitle={siteTitle} />
      <SanityLive includeDrafts={isDraftMode} waitFor={liveWaitFor} />
      {isDraftMode ? <VisualEditing /> : <SpeedInsights />}
    </div>
  );
};
export default SiteLayout;
