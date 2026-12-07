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
import { structure } from "@/plugins/structure";
import { schemaTypes, singletonTypeNames } from "@/schemas/schemaTypes";

const singletonTypes: ReadonlySet<string> = new Set(singletonTypeNames);
// Removing these from a singleton would break or duplicate site-wide content
const singletonExcludedActions = new Set(["delete", "duplicate", "unpublish"]);

export default defineConfig({
  basePath: "/studio",
  projectId: publicEnv.projectId,
  dataset: publicEnv.dataset,
  title: publicEnv.studioTitle,
  schema: { types: schemaTypes },
  document: {
    singletons: [...singletonTypeNames],
    actions: (prev, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? prev.filter(
            ({ action }) => !(action && singletonExcludedActions.has(action)),
          )
        : prev,
  },
  plugins: [
    structureTool({ structure }),
    // Live preview of pages with click-to-edit overlays
    presentation(),
    // Add an image asset source for Unsplash
    unsplashImageAsset(),
    // Vision lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: publicEnv.apiVersion }),
  ],
});
