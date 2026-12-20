import type { Metadata } from "next";
import CmsPage from "@/components/CmsPage";
import JsonLd from "@/components/JsonLd";
import { getServerEnv } from "@/lib/env/server";
import { homeJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { imageUrl } from "@/lib/sanity/image";
import {
  fetchBranding,
  fetchHomeMeta,
  fetchSettings,
} from "@/lib/sanity/queries";

const logoWidth = 600;

export const generateMetadata = async (): Promise<Metadata> => {
  const [settings, homeMeta] = await Promise.all([
    fetchSettings(),
    fetchHomeMeta(),
  ]);
  return buildPageMetadata({ settings, seo: homeMeta?.seo });
};

const HomePage = async () => {
  const [settings, branding] = await Promise.all([
    fetchSettings(),
    fetchBranding(),
  ]);
  const siteName = settings.title ?? "Title";
  const ownerType = settings.ownerType ?? "person";
  return (
    <>
      <JsonLd
        data={homeJsonLd({
          siteUrl: getServerEnv().siteUrl,
          siteName,
          description: settings.description,
          owner: {
            type: ownerType,
            name: settings.ownerName ?? siteName,
            email: settings.email,
            phone: settings.phone,
            address: settings.address,
            openingHours: settings.openingHours,
            logoUrl:
              ownerType === "person"
                ? undefined
                : imageUrl(branding.logo, logoWidth),
            profileUrls: (settings.socialLinks ?? []).flatMap(({ url }) =>
              url ? [url] : [],
            ),
          },
        })}
      />
      <CmsPage />
    </>
  );
};
export default HomePage;
