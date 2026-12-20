import { BellIcon } from "@sanity/icons/Bell";
import { defineField, defineType } from "sanity";
import { navLink } from "@/schemas/objects/navLink";

const announcementBackgrounds = [
  { title: "Brand colour", value: "primary" },
  { title: "Soft", value: "muted" },
] as const;

export default defineType({
  name: "announcement",
  title: "Announcement",
  description:
    "A strip across the top of every page for promotions, events and temporary notices.",
  type: "document",
  icon: BellIcon,
  fields: [
    defineField({
      name: "isEnabled",
      title: "Show the announcement",
      description:
        "Publish after changing this. Turn it off to keep the text for next time.",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "message",
      title: "Message",
      description: 'One short sentence, e.g. "20% off all prints this week".',
      type: "string",
      validation: (rule) => [
        rule.required(),
        rule
          .max(100)
          .warning("Long messages take up a lot of space on phones."),
      ],
    }),
    defineField({
      name: "links",
      title: "Link",
      description: "Optional. Shown after the message.",
      type: "array",
      of: [navLink],
      validation: (rule) => rule.max(1),
    }),
    defineField({
      name: "startsAt",
      title: "Show from",
      description:
        "Optional. Uses your time zone. The text can still be found in the page's code before then, so don't use this for secrets.",
      type: "datetime",
    }),
    defineField({
      name: "endsAt",
      title: "Show until",
      description:
        "Optional. The announcement disappears by itself at this time.",
      type: "datetime",
      validation: (rule) =>
        rule.custom((endsAt, { document }) => {
          const startsAt = document?.startsAt;
          return endsAt &&
            typeof startsAt === "string" &&
            Date.parse(endsAt) <= Date.parse(startsAt)
            ? "Choose a time after the start."
            : true;
        }),
    }),
    defineField({
      name: "isDismissible",
      title: "Let visitors close it",
      description:
        "It stays closed for that visitor until you publish a change to the announcement.",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "background",
      title: "Background",
      description: "Colours come from the theme in Settings.",
      type: "string",
      options: {
        list: [...announcementBackgrounds],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "primary",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Announcement" }),
  },
});
