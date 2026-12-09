import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";
import { pathField } from "@/schemas/fields/pathField";

export default defineType({
  name: "project",
  title: "Project",
  description: "A piece of work in your portfolio.",
  type: "document",
  icon: CaseIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    pathField("content"),
    defineField({
      name: "summary",
      title: "Summary",
      description: "One or two sentences shown in the portfolio list.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) =>
        rule.max(200).warning("Keep summaries short so lists stay tidy."),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      description: "Shown at the top of the project and in the portfolio list.",
      type: "imageWithAlt",
      group: "content",
    }),
    defineField({
      name: "when",
      title: "When",
      description: 'Any format, e.g. "2025" or "Spring 2024".',
      type: "string",
      group: "content",
    }),
    defineField({
      name: "client",
      title: "Client or organisation",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      description:
        "Optional, e.g. the services or skills involved. Press Enter after each one.",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "link",
      title: "Project link",
      description: "Optional, e.g. the finished website or a case study.",
      type: "link",
      group: "content",
    }),
    defineField({
      name: "content",
      title: "Description",
      type: "richText",
      group: "content",
    }),
    defineField({
      name: "seo",
      title: "Search & sharing",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "when", media: "coverImage" },
  },
});
