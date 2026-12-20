import { SplitVerticalIcon } from "@sanity/icons/SplitVertical";
import { defineField, defineType } from "sanity";
import { buttonsField, headingField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "imageTextSection",
  title: "Image with text",
  description: "An image beside a heading, text and buttons.",
  type: "object",
  icon: SplitVerticalIcon,
  fields: [
    headingField(),
    defineField({
      name: "text",
      title: "Text",
      type: "simpleText",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "imageWithAlt",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagePosition",
      title: "Image position",
      description: "On phones, the image is always shown above the text.",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "left",
    }),
    buttonsField(),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", media: "image" },
    prepare: ({ title, media }) => ({
      title: title ?? "Image with text",
      subtitle: "Image with text",
      media,
    }),
  },
});
