import { UsersIcon } from "@sanity/icons/Users";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "logosSection",
  title: "Logos",
  description:
    "A row of logos, e.g. clients, partners, awards or places you've been featured.",
  type: "object",
  icon: UsersIcon,
  fields: [
    headingField('e.g. "Trusted by" or "As seen in"'),
    defineField({
      name: "logos",
      title: "Logos",
      description:
        "Drag to reorder. Select several files at once to upload them together. Transparent backgrounds work best; check they're readable in dark mode if your website has one.",
      type: "array",
      of: [
        defineArrayMember({
          name: "logo",
          title: "Logo",
          type: "image",
          fields: [
            defineField({
              name: "alt",
              title: "Name",
              description:
                'Whose logo it is, e.g. "Acme". Read aloud to visitors using screen readers.',
              type: "string",
              validation: (rule) =>
                rule
                  .required()
                  .warning("Add the name for visitors who can't see the logo."),
            }),
            defineField({
              name: "url",
              title: "Website address",
              description:
                "Optional. Makes the logo a link. The full address, starting with https://",
              type: "url",
              validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
            }),
          ],
        }),
      ],
      options: { layout: "grid" },
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", logos: "logos", media: "logos.0" },
    prepare: ({ title, logos, media }) => ({
      title: title ?? "Logos",
      subtitle: `${Array.isArray(logos) ? logos.length : 0} logos`,
      media,
    }),
  },
});
