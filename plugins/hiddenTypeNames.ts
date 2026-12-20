import { isAdvancedMode } from "@/plugins/advancedMode";
import { siteConfig } from "@/site.config";

const { blog, projects } = siteConfig.modules;

/**
 * Document types editors can't see or create: advanced-only ones, and
 * switched-off modules. Read once per load; toggling advanced mode reloads
 * the Studio.
 */
export const hiddenTypeNames: ReadonlySet<string> = new Set([
  ...(isAdvancedMode() ? [] : ["redirect"]),
  ...(blog.enabled ? [] : ["post"]),
  ...(projects.enabled ? [] : ["project", "projectOrder"]),
]);
