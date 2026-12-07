import { SpeedInsights } from "@vercel/speed-insights/next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import AlertBanner from "@/components/AlertBanner";
import Navigation from "@/components/Nav";
import { liveWaitFor, SanityLive } from "@/lib/sanity/live";
import { fetchRoutes } from "@/lib/sanity/queries";

const SiteLayout = async ({ children }: { children: ReactNode }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const routes = await fetchRoutes(isDraftMode ? "drafts" : "published");

  return (
    <div className="min-h-screen">
      <header>
        {isDraftMode ? <AlertBanner /> : null}
        <Navigation routes={routes} />
      </header>
      <main>{children}</main>
      <SanityLive includeDrafts={isDraftMode} waitFor={liveWaitFor} />
      {isDraftMode ? <VisualEditing /> : <SpeedInsights />}
    </div>
  );
};
export default SiteLayout;
