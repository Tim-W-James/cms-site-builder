import { LaunchIcon } from "@sanity/icons/Launch";
import { defineField, defineType } from "sanity";

export default defineType({
  name: "button",
  title: "Button",
  type: "object",
  icon: LaunchIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      description: 'Short and action-focused, e.g. "Get in touch".',
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "link",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "variant",
      title: "Style",
      description:
        "Use Solid for the main action and Outline for a secondary one.",
      type: "string",
      options: {
        list: [
          { title: "Solid", value: "solid" },
          { title: "Outline", value: "outline" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "solid",
    }),
  ],
  preview: { select: { title: "label", subtitle: "link.page.title" } },
});
