import type { Metadata } from "next";
import CmsPage from "@/components/CmsPage";
import { buildPageMetadata } from "@/lib/metadata";
import { fetchHomeMeta, fetchSettings } from "@/lib/sanity/queries";

export const generateMetadata = async (): Promise<Metadata> => {
  const [settings, homeMeta] = await Promise.all([
    fetchSettings(),
    fetchHomeMeta(),
  ]);
  return buildPageMetadata({ settings, seo: homeMeta?.seo });
};

const HomePage = () => <CmsPage />;
export default HomePage;
