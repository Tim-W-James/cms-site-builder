import { SparklesIcon } from "@sanity/icons/Sparkles";
import { defineField, defineType } from "sanity";
import { buttonsField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "callToActionSection",
  title: "Call to action",
  description:
    'A short, eye-catching prompt with buttons, e.g. "Ready to book?".',
  type: "object",
  icon: SparklesIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      description: 'e.g. "Ready to book a session?"',
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "text", title: "Text", type: "simpleText" }),
    buttonsField(),
    ...sharedFields({ background: "primary", width: "narrow" }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title, subtitle: "Call to action" }),
  },
});
