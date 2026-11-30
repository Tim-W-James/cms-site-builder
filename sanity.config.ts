"use client";

/**
 * This config is used to set up Sanity Studio that's mounted on the `/app/studio/[[...tool]]/page.tsx` route
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { unsplashImageAsset } from "sanity-plugin-asset-source-unsplash";
import { publicEnv } from "@/lib/env/public";
import { presentation } from "@/plugins/presentation";
import { singletonPlugin } from "@/plugins/singeton";
import { singletonStructure } from "@/plugins/singletonStructure";
import navType from "@/schemas/nav";
import pageType from "@/schemas/page";
import pageMetaType from "@/schemas/pageMeta";
import homePageType from "@/schemas/pages/home";
import pagesType from "@/schemas/pages/pages";
import settingsType from "@/schemas/settings";

const singletonTypes = [settingsType, navType, homePageType];

export default defineConfig({
  basePath: "/studio",
  projectId: publicEnv.projectId,
  dataset: publicEnv.dataset,
  title: publicEnv.studioTitle,
  schema: {
    // If you want more content types, you can add them to this array
    types: [
      settingsType,
      homePageType,
      navType,
      pagesType,
      pageType,
      pageMetaType,
    ],
  },
  plugins: [
    structureTool({ structure: singletonStructure(singletonTypes) }),
    // Live preview of pages with click-to-edit overlays
    presentation(),
    // Configures the global "new document" button, and document actions, to
    // suit a singleton
    singletonPlugin({ type: singletonTypes.map(({ name }) => name) }),
    // Add an image asset source for Unsplash
    unsplashImageAsset(),
    // Vision lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: publicEnv.apiVersion }),
  ],
});
