import { DashboardIcon } from "@sanity/icons/Dashboard";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  columnsField,
  headingField,
  introField,
  styleField,
} from "@/sections/fields";
import { siteConfig } from "@/site.config";

export default defineType({
  name: "cardGridSection",
  title: "Cards",
  description:
    "A grid of cards, e.g. services or features, or your latest blog posts or projects.",
  type: "object",
  icon: DashboardIcon,
  fields: [
    headingField(),
    introField(),
    defineField({
      name: "source",
      title: "Show",
      type: "string",
      options: {
        list: [
          { title: "Cards I write myself", value: "manual" },
          { title: "Latest blog posts", value: "posts" },
          { title: "Latest projects", value: "projects" },
        ],
        layout: "radio",
      },
      initialValue: "manual",
      hidden: () =>
        !(
          siteConfig.modules.blog.enabled || siteConfig.modules.projects.enabled
        ),
      validation: (rule) =>
        rule.custom((value) =>
          (value === "posts" && !siteConfig.modules.blog.enabled) ||
          (value === "projects" && !siteConfig.modules.projects.enabled)
            ? "This website doesn't have that section. Choose another option."
            : true,
        ),
    }),
    defineField({
      name: "count",
      title: "How many",
      type: "number",
      options: {
        list: [3, 6, 9, 12],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: 3,
      hidden: ({ parent }) => !parent?.source || parent.source === "manual",
    }),
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      of: [
        defineArrayMember({
          name: "card",
          title: "Card",
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "imageWithAlt",
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "text", title: "Text", type: "simpleText" }),
            defineField({
              name: "link",
              title: "Link",
              description: "Optional. Makes the whole card clickable.",
              type: "link",
            }),
          ],
          preview: { select: { title: "title", media: "image" } },
        }),
      ],
      hidden: ({ parent }) =>
        Boolean(parent?.source && parent.source !== "manual"),
      validation: (rule) =>
        rule.custom((cards, { parent }) => {
          const isManual =
            typeof parent !== "object" ||
            parent === null ||
            !("source" in parent) ||
            !parent.source ||
            parent.source === "manual";
          return isManual && !(Array.isArray(cards) && cards.length > 0)
            ? "Add at least one card."
            : true;
        }),
    }),
    columnsField(),
    styleField(),
  ],
  preview: {
    select: { title: "heading", cards: "cards" },
    prepare: ({ title, cards }) => ({
      title: title ?? "Cards",
      subtitle: `${Array.isArray(cards) ? cards.length : 0} cards`,
    }),
  },
});
