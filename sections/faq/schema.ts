import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, introField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "faqSection",
  title: "Questions and answers",
  description: "Questions visitors can click to reveal the answer.",
  type: "object",
  icon: HelpCircleIcon,
  fields: [
    headingField(),
    introField(),
    defineField({
      name: "items",
      title: "Questions",
      type: "array",
      of: [
        defineArrayMember({
          name: "faqItem",
          title: "Question",
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "simpleText",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "question" } },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields({ width: "narrow" }),
  ],
  preview: {
    select: { title: "heading", items: "items" },
    prepare: ({ title, items }) => ({
      title: title ?? "Questions and answers",
      subtitle: `${Array.isArray(items) ? items.length : 0} questions`,
    }),
  },
});
