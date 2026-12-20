import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  columnsField,
  headingField,
  introField,
  sharedFields,
} from "@/sections/fields";

export default defineType({
  name: "peopleSection",
  title: "People",
  description:
    "People and how to reach them, e.g. your agent and manager, or your team.",
  type: "object",
  icon: UserIcon,
  fields: [
    headingField('e.g. "Representation" or "Our team"'),
    introField(),
    defineField({
      name: "people",
      title: "People",
      description: "Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          name: "person",
          title: "Person",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "role",
              title: "Role",
              description: 'e.g. "Agent, Acme Talent" or "Producer"',
              type: "string",
            }),
            defineField({
              name: "photo",
              title: "Photo",
              description:
                "Optional. Cropped to a square; set the focus point to the face.",
              type: "imageWithAlt",
            }),
            defineField({ name: "bio", title: "About", type: "simpleText" }),
            defineField({
              name: "email",
              title: "Email",
              description: "Shown to everyone who visits the page.",
              type: "email",
            }),
            defineField({
              name: "phone",
              title: "Phone",
              description:
                "Shown to everyone who visits the page. Include the country code, e.g. +61 2 1234 5678.",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "Website",
              description: "The full address, starting with https://",
              type: "url",
              validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "role", media: "photo" },
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    columnsField(),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", people: "people" },
    prepare: ({ title, people }) => ({
      title: title ?? "People",
      subtitle: `${Array.isArray(people) ? people.length : 0} people`,
    }),
  },
});
