import type { Metadata } from "next";
import CmsPage from "@/components/CmsPage";
import { buildPageMetadata } from "@/lib/metadata";
import { fetchSettings } from "@/lib/sanity/queries";

export const generateMetadata = async (): Promise<Metadata> =>
  buildPageMetadata({ settings: await fetchSettings() });

const HomePage = () => <CmsPage />;
export default HomePage;
