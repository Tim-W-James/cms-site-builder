import { DocumentIcon } from "@sanity/icons/Document";
import { defineField, defineType, getPublishedId } from "sanity";
import { publicEnv } from "@/lib/env/public";
import { pageLayoutFields } from "@/schemas/fields/pageLayoutFields";
import { pathField } from "@/schemas/fields/pathField";
import { sectionsField } from "@/sections/schemaTypes";

const linkCountQuery = `count(*[_type in ["navigation", "settings"] && references($id)])`;

export default defineType({
  name: "page",
  title: "Page",
  description: "A page on your website, such as About or Services.",
  type: "document",
  icon: DocumentIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      description:
        "The main heading at the top of the page. Also used in the browser tab and search results.",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    pathField("content"),
    sectionsField("content"),
    ...pageLayoutFields("content"),
    defineField({
      name: "seo",
      title: "Search & sharing",
      type: "seo",
      group: "seo",
    }),
  ],
  validation: (rule) =>
    rule
      .custom(async (document, context) => {
        if (!document?._id) {
          return true;
        }
        const linkCount = await context
          .getClient({ apiVersion: publicEnv.apiVersion })
          .fetch<number>(linkCountQuery, {
            id: getPublishedId(document._id),
          });
        return linkCount > 0
          ? true
          : "This page isn't in the menu or footer, so visitors can only reach it through links on other pages. Add it under Menu if it should appear there.";
      })
      .warning(),
  preview: {
    select: { title: "title", path: "path.current" },
    prepare: ({ title, path }) => ({
      title: title ?? "Untitled page",
      subtitle: path ? `/${path}` : "No web address yet",
    }),
  },
});
