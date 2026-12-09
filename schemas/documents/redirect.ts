import { ArrowRightIcon } from "@sanity/icons/ArrowRight";
import { defineField, defineType } from "sanity";
import { validatePagePath } from "@/lib/pagePath";

/** Deterministic id for the redirect from a path, so each path has at most one. */
export const redirectId = (fromPath: string) => `redirect-${fromPath}`;

export default defineType({
  name: "redirect",
  title: "Redirect",
  description:
    "Sends visitors and search engines from an old web address to the page that replaced it. Created automatically when a published page's address changes.",
  type: "document",
  icon: ArrowRightIcon,
  fields: [
    defineField({
      name: "from",
      title: "Old address",
      description:
        "The end of the old address, e.g. old-services for yoursite.com/old-services. Only single-level addresses are supported.",
      type: "string",
      validation: (rule) => rule.custom((value) => validatePagePath(value)),
    }),
    defineField({
      name: "to",
      title: "Send visitors to",
      type: "link",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isPermanent",
      title: "Permanent",
      description:
        "Tells search engines to replace the old address with the new one. Turn off only for a temporary move.",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { from: "from", pageTitle: "to.page.title", url: "to.url" },
    prepare: ({ from, pageTitle, url }) => ({
      title: from ? `/${from}` : "New redirect",
      subtitle: `→ ${pageTitle ?? url ?? "…"}`,
    }),
  },
});
