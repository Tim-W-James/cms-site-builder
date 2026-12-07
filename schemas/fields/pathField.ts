import { defineField } from "sanity";
import { slugify, validatePagePath } from "@/lib/pagePath";
import PathInput from "@/schemas/fields/PathInput";

/** The URL path of a routable document, filled in from its `title`. */
export const pathField = (group?: string) =>
  defineField({
    name: "path",
    title: "Web address",
    description:
      "The end of this page's address, e.g. about-us for yoursite.com/about-us. Filled in from the title until the page is first published.",
    type: "slug",
    group,
    options: {
      source: "title",
      slugify: (title: string) => slugify(title),
    },
    components: { input: PathInput },
    validation: (rule) =>
      rule.custom((value) => validatePagePath(value?.current)),
  });
