import { StarIcon } from "@sanity/icons/Star";
import { defineField, defineType } from "sanity";
import { buttonsField, sharedFields } from "@/sections/fields";

export const heroLayouts = [
  { title: "Text beside image", value: "split" },
  { title: "Text over image", value: "overlay" },
  { title: "Centred text", value: "centered" },
] as const;

export default defineType({
  name: "heroSection",
  title: "Banner",
  description:
    "A large heading with optional image and buttons. As the first section, its heading replaces the page title.",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      description: "Short and clear, e.g. your name and what you do.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      description: "One or two sentences under the heading.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "image",
      title: "Image",
      description:
        "A large, high-quality photo works best. Set the focus point so the important part stays visible when cropped.",
      type: "imageWithAlt",
      hidden: ({ parent }) => parent?.layout === "centered",
    }),
    buttonsField(),
    defineField({
      name: "layout",
      title: "Layout",
      description:
        "Text over image darkens the image so the text stays readable.",
      type: "string",
      options: { list: [...heroLayouts], layout: "radio" },
      initialValue: "split",
    }),
    defineField({
      name: "isFullHeight",
      title: "Fill the screen",
      description:
        "Makes the image as tall as the visitor's screen. Best as the first section.",
      type: "boolean",
      initialValue: false,
      hidden: ({ parent }) => parent?.layout !== "overlay",
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", media: "image" },
    prepare: ({ title, media }) => ({ title, subtitle: "Banner", media }),
  },
});
