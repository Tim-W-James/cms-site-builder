import { BlockquoteIcon } from "@sanity/icons/Blockquote";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "testimonialsSection",
  title: "Testimonials",
  description: "Quotes from clients or colleagues.",
  type: "object",
  icon: BlockquoteIcon,
  fields: [
    headingField(),
    defineField({
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        defineArrayMember({
          name: "testimonial",
          title: "Testimonial",
          type: "object",
          fields: [
            defineField({
              name: "quote",
              title: "Quote",
              type: "text",
              rows: 4,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "role",
              title: "Role or company",
              description: 'e.g. "Marketing Manager, Acme"',
              type: "string",
            }),
            defineField({
              name: "photo",
              title: "Photo",
              description: "Optional. A square photo of the person works best.",
              type: "imageWithAlt",
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "quote", media: "photo" },
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", testimonials: "testimonials" },
    prepare: ({ title, testimonials }) => ({
      title: title ?? "Testimonials",
      subtitle: `${Array.isArray(testimonials) ? testimonials.length : 0} testimonials`,
    }),
  },
});
