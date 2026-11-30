import type { Metadata, Viewport } from "next";
import {
  NextStudio,
  metadata as studioMetadata,
  viewport as studioViewport,
} from "next-sanity/studio";
import { publicEnv } from "@/lib/env/public";
import config from "@/sanity.config";

export const metadata: Metadata = {
  ...studioMetadata,
  title: publicEnv.studioTitle,
};

export const viewport: Viewport = studioViewport;

const StudioPage = () => <NextStudio config={config} />;
export default StudioPage;
