import { ThListIcon } from "@sanity/icons/ThList";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, introField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "creditsSection",
  title: "Credits",
  description:
    "A compact list of work in groups, e.g. an actor's Film, Television and Theatre credits.",
  type: "object",
  icon: ThListIcon,
  fields: [
    headingField('e.g. "Credits" or "Selected exhibitions"'),
    introField(),
    defineField({
      name: "groups",
      title: "Groups",
      description: "Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          name: "creditGroup",
          title: "Group",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              description:
                'e.g. "Film" or "Theatre". Leave blank if there\'s only one group.',
              type: "string",
            }),
            defineField({
              name: "credits",
              title: "Credits",
              description:
                "Shown in this order, so put the most recent first if that suits.",
              type: "array",
              of: [
                defineArrayMember({
                  name: "credit",
                  title: "Credit",
                  type: "object",
                  fields: [
                    defineField({
                      name: "title",
                      title: "Title",
                      description: "The film, show, play or project.",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: "role",
                      title: "Role",
                      description: 'e.g. "Ophelia" or "Cinematographer"',
                      type: "string",
                    }),
                    defineField({
                      name: "company",
                      title: "Director or company",
                      description:
                        'e.g. "Dir. Jane Smith" or "Acme Theatre Company"',
                      type: "string",
                    }),
                    defineField({
                      name: "year",
                      title: "Year",
                      description:
                        'Any format, e.g. "2025" or "In production".',
                      type: "string",
                    }),
                  ],
                  preview: {
                    select: { title: "title", role: "role", year: "year" },
                    prepare: ({ title, role, year }) => ({
                      title,
                      subtitle: [role, year].filter(Boolean).join(" · "),
                    }),
                  },
                }),
              ],
              validation: (rule) => rule.min(1),
            }),
          ],
          preview: {
            select: { title: "title", credits: "credits" },
            prepare: ({ title, credits }) => ({
              title: title ?? "Credits",
              subtitle: `${Array.isArray(credits) ? credits.length : 0} credits`,
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", groups: "groups" },
    prepare: ({ title, groups }) => ({
      title: title ?? "Credits",
      subtitle: `${Array.isArray(groups) ? groups.length : 0} groups`,
    }),
  },
});
