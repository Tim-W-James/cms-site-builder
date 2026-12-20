"use client";

/**
 * This config is used to set up Sanity Studio that's mounted on the `/app/studio/[[...tool]]/page.tsx` route
 */

import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { unsplashImageAsset } from "sanity-plugin-asset-source-unsplash";
import { publicEnv } from "@/lib/env/public";
import AdvancedModeNavbar from "@/plugins/AdvancedModeNavbar";
import { isAdvancedMode } from "@/plugins/advancedMode";
import ContentToolLayout from "@/plugins/ContentToolLayout";
import HelpTool from "@/plugins/HelpTool";
import {
  withDeleteWarning,
  withRedirectOnPublish,
} from "@/plugins/pageActions";
import { presentation } from "@/plugins/presentation";
import StudioIcon from "@/plugins/StudioIcon";
import { structure } from "@/plugins/structure";
import { schemaTypes, singletonTypeNames } from "@/schemas/schemaTypes";
import { siteConfig } from "@/site.config";

const singletonTypes: ReadonlySet<string> = new Set(singletonTypeNames);
// Removing these from a singleton would break or duplicate site-wide content
const singletonExcludedActions = new Set(["delete", "duplicate", "unpublish"]);

// Read once per load; toggling advanced mode reloads the Studio
const isAdvanced = isAdvancedMode();

/** Types editors can't create: advanced-only ones, and switched-off modules. */
const hiddenTemplateIds: ReadonlySet<string> = new Set([
  ...(isAdvanced ? [] : ["redirect"]),
  ...(siteConfig.modules.blog.enabled ? [] : ["post"]),
  ...(siteConfig.modules.projects.enabled ? [] : ["project", "projectOrder"]),
]);

export default defineConfig({
  basePath: "/studio",
  projectId: publicEnv.projectId,
  dataset: publicEnv.dataset,
  title: publicEnv.studioTitle,
  icon: StudioIcon,
  schema: { types: schemaTypes },
  document: {
    singletons: [...singletonTypeNames],
    actions: (prev, { schemaType }) => {
      if (singletonTypes.has(schemaType)) {
        return prev.filter(
          ({ action }) => !(action && singletonExcludedActions.has(action)),
        );
      }
      if (schemaType === "page") {
        return prev.map((action) => {
          if (action.action === "publish") {
            return withRedirectOnPublish(action);
          }
          return action.action === "delete"
            ? withDeleteWarning(action)
            : action;
        });
      }
      return prev;
    },
    newDocumentOptions: (prev) =>
      prev.filter(({ templateId }) => !hiddenTemplateIds.has(templateId)),
    comments: { enabled: isAdvanced },
  },
  // Collaboration and scheduling features that confuse non-technical editors
  tasks: { enabled: isAdvanced },
  releases: { enabled: isAdvanced },
  scheduledDrafts: { enabled: isAdvanced },
  scheduledPublishing: { enabled: isAdvanced },
  mediaLibrary: { enabled: isAdvanced },
  announcements: { enabled: false },
  studio: {
    components: {
      navbar: AdvancedModeNavbar,
      activeToolLayout: ContentToolLayout,
    },
  },
  tools: (prev) => [
    ...prev,
    { name: "help", title: "Help", icon: HelpCircleIcon, component: HelpTool },
  ],
  plugins: [
    // Live preview of pages with click-to-edit overlays; the first tool, so
    // the Studio opens on it
    presentation(),
    structureTool({ title: "All content", structure }),
    // Add an image asset source for Unsplash
    unsplashImageAsset(),
    // Vision lets developers query content with GROQ
    // https://www.sanity.io/docs/the-vision-plugin
    ...(isAdvanced
      ? [visionTool({ defaultApiVersion: publicEnv.apiVersion })]
      : []),
  ],
});
