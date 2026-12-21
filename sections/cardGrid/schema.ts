import { DashboardIcon } from "@sanity/icons/Dashboard";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  columnsField,
  headingField,
  introField,
  sharedFields,
} from "@/sections/fields";
import { siteConfig } from "@/site.config";

const { blog, projects } = siteConfig.modules;

const enabledTypes = [
  ...(blog.enabled ? ["post"] : []),
  ...(projects.enabled ? ["project"] : []),
];

const sourceOf = (parent: unknown) =>
  typeof parent === "object" && parent !== null && "source" in parent
    ? (parent.source ?? "manual")
    : "manual";

const sourceSubtitles = new Map<unknown, string>([
  ["posts", "Latest blog posts"],
  ["projects", "Projects"],
]);

export default defineType({
  name: "cardGridSection",
  title: "Cards",
  description:
    "A grid of cards, e.g. services or features, or your blog posts or projects.",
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
          {
            title: `Projects, in ${projects.title} order`,
            value: "projects",
          },
          { title: "Posts and projects I choose", value: "chosen" },
        ],
        layout: "radio",
      },
      initialValue: "manual",
      hidden: () => enabledTypes.length === 0,
      validation: (rule) =>
        rule.custom((value) =>
          (value === "posts" && !blog.enabled) ||
          (value === "projects" && !projects.enabled)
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
      hidden: ({ parent }) => !sourceSubtitles.has(sourceOf(parent)),
    }),
    defineField({
      name: "chosen",
      title: "Posts and projects",
      description:
        "Shown in this order; drag to reorder. Any that aren't published yet appear once they are.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "post" }, { type: "project" }],
          options: {
            disableNew: true,
            filter: "_type in $enabledTypes",
            filterParams: { enabledTypes },
          },
        }),
      ],
      hidden: ({ parent }) => sourceOf(parent) !== "chosen",
      validation: (rule) => [
        rule.unique(),
        rule.custom((chosen, { parent }) =>
          sourceOf(parent) === "chosen" &&
          !(Array.isArray(chosen) && chosen.length > 0)
            ? "Choose at least one post or project."
            : true,
        ),
      ],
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
          // `link` starts as a page link, which would make this optional field required
          initialValue: { link: undefined },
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
      hidden: ({ parent }) => sourceOf(parent) !== "manual",
      validation: (rule) =>
        rule.custom((cards, { parent }) =>
          sourceOf(parent) === "manual" &&
          !(Array.isArray(cards) && cards.length > 0)
            ? "Add at least one card."
            : true,
        ),
    }),
    columnsField(),
    ...sharedFields(),
  ],
  preview: {
    select: {
      title: "heading",
      source: "source",
      cards: "cards",
      chosen: "chosen",
    },
    prepare: ({ title, source, cards, chosen }) => {
      const items = source === "chosen" ? chosen : cards;
      return {
        title: title ?? "Cards",
        subtitle:
          sourceSubtitles.get(source) ??
          `${Array.isArray(items) ? items.length : 0} cards`,
      };
    },
  },
});
