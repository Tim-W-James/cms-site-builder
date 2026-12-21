import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingLinksField } from "@/schemas/fields/headingLinksField";
import { pathField } from "@/schemas/fields/pathField";
import { sectionsField } from "@/sections/schemaTypes";

export default defineType({
  name: "project",
  title: "Project",
  description: "A piece of work in your portfolio.",
  type: "document",
  icon: CaseIcon,
  // `link` starts as a page link, which would make this optional field required
  initialValue: { link: undefined },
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
        "Optional, e.g. Weddings or Short films. Press Enter after each one. Visitors can click one to see every project with it, so reuse the same tags.",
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
      description:
        "Shown in a column that's comfortable to read. For wide galleries and videos, use More content below.",
      type: "richText",
      group: "content",
    }),
    headingLinksField({ group: "content" }),
    defineField({
      name: "details",
      title: "Credits and details",
      description:
        "Optional facts listed under the description, e.g. Director, Medium, Dimensions or Location.",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          name: "projectDetail",
          title: "Detail",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              description: 'e.g. "Director" or "Medium"',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "value",
              title: "Text",
              description:
                'e.g. "Jane Smith" or "Oil on linen". Put each name on its own line if there are several.',
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    sectionsField("content", {
      title: "More content",
      description:
        "Optional sections shown below the description, e.g. a wide Gallery or Video. Use Add item to choose one, and drag to reorder.",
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
