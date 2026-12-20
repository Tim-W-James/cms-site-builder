import { ClockIcon } from "@sanity/icons/Clock";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, introField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "timelineSection",
  title: "Timeline",
  description: "Events in order, e.g. work experience, education or a history.",
  type: "object",
  icon: ClockIcon,
  fields: [
    headingField(),
    introField(),
    defineField({
      name: "entries",
      title: "Entries",
      description:
        "Shown in this order, so put the most recent first if that suits.",
      type: "array",
      of: [
        defineArrayMember({
          name: "timelineEntry",
          title: "Entry",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              description: 'e.g. "Senior Designer"',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "organisation",
              title: "Organisation or place",
              description: 'e.g. "Acme Studio, Sydney"',
              type: "string",
            }),
            defineField({
              name: "period",
              title: "When",
              description: 'Any format, e.g. "2021 – present" or "March 2019".',
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "simpleText",
            }),
          ],
          preview: {
            select: {
              title: "title",
              organisation: "organisation",
              period: "period",
            },
            prepare: ({ title, organisation, period }) => ({
              title,
              subtitle: [organisation, period].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields({ width: "narrow" }),
  ],
  preview: {
    select: { title: "heading", entries: "entries" },
    prepare: ({ title, entries }) => ({
      title: title ?? "Timeline",
      subtitle: `${Array.isArray(entries) ? entries.length : 0} entries`,
    }),
  },
});
