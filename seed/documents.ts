import type { SeedDocument } from "./helpers.ts";
import { buildPages } from "./pages.ts";
import { posts } from "./posts.ts";
import { projects } from "./projects.ts";
import { siteDocuments } from "./site.ts";

/**
 * Every document in the example website: a fictional illustrator's site that
 * uses each section, module and site-wide option. Events are dated around
 * `today`, so there are always some to come and some past.
 */
export const buildSeedDocuments = (today: Date): SeedDocument[] => [
  ...siteDocuments,
  ...buildPages(today),
  ...projects,
  ...posts,
];
