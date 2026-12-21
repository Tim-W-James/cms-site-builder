import { HomeIcon } from "@sanity/icons/Home";
import { defineField, defineType } from "sanity";
import { pageLayoutFields } from "@/schemas/fields/pageLayoutFields";
import { sectionsField } from "@/sections/schemaTypes";

export default defineType({
  name: "home",
  title: "Home Page",
  description: "The first page visitors see at your website's main address.",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      description:
        "The main heading at the top of the home page. The browser tab and search results use your website name from Settings instead.",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    sectionsField("content"),
    ...pageLayoutFields("content"),
    defineField({
      name: "seo",
      title: "Search & sharing",
      description:
        "Leave blank to use the website name and description from Settings.",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Home Page" }),
  },
});
