import { SparkleIcon } from "@sanity/icons/Sparkle";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "pressSection",
  title: "Press and awards",
  description:
    "Reviews, articles and awards, each with an optional quote, image and link.",
  type: "object",
  icon: SparkleIcon,
  fields: [
    headingField('e.g. "Press" or "Awards"'),
    defineField({
      name: "items",
      title: "Press and awards",
      description: "Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          name: "pressItem",
          title: "Review, article or award",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Publication or award",
              description: 'e.g. "The Daily News" or "Best Short Film"',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "detail",
              title: "Details",
              description:
                'e.g. "Jane Smith, March 2025" or "Winner, Acme Film Festival 2025"',
              type: "string",
            }),
            defineField({
              name: "quote",
              title: "Quote",
              description:
                "Optional. One or two sentences; quotation marks are added for you.",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "image",
              title: "Logo or laurel",
              description:
                "Optional. Shown whole. Transparent backgrounds work best; check it's readable in dark mode if your website has one.",
              type: "imageWithAlt",
            }),
            defineField({
              name: "url",
              title: "Website address",
              description:
                "Optional. The full address of the article or award, starting with https://",
              type: "url",
              validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "detail", media: "image" },
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", items: "items" },
    prepare: ({ title, items }) => ({
      title: title ?? "Press and awards",
      subtitle: `${Array.isArray(items) ? items.length : 0} items`,
    }),
  },
});
