import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { defineField, defineType } from "sanity";
import { embedProviderNames, parseEmbed } from "@/lib/embed";
import { headingField, introField, sharedFields } from "@/sections/fields";

const providers = new Intl.ListFormat("en", { type: "disjunction" }).format(
  embedProviderNames,
);

export default defineType({
  name: "embedSection",
  title: "Map, form or booking",
  description:
    "Shows something from another service, such as a map, contact form, booking calendar or playlist.",
  type: "object",
  icon: EarthGlobeIcon,
  fields: [
    headingField('e.g. "Find us" or "Book a time"'),
    introField(),
    defineField({
      name: "code",
      title: "Address or embed code",
      description: `Paste a link or embed code from ${providers}. For Google Maps, find the place, choose Share, then "Embed a map", and copy the HTML. For Bandcamp, choose Share/Embed, then Embed, and copy the code. The service may set its own cookies.`,
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value || parseEmbed(value)
              ? true
              : `This can't be shown on your website. Paste a full link or embed code from ${providers}. Ordinary Google Maps and Bandcamp links don't work; use Share, then the option to embed.`,
          ),
    }),
    defineField({
      name: "title",
      title: "What it shows",
      description:
        'Describes it for visitors using screen readers, e.g. "Map of our studio" or "Contact form".',
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "height",
      title: "Height",
      description:
        "Choose Tall for longer forms and booking calendars, so visitors don't need to scroll inside them. Music players have a fixed height.",
      type: "string",
      options: {
        list: [
          { title: "Short", value: "short" },
          { title: "Medium", value: "medium" },
          { title: "Tall", value: "tall" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "medium",
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "title", heading: "heading" },
    prepare: ({ title, heading }) => ({
      title: heading ?? title ?? "Map, form or booking",
      subtitle: "Map, form or booking",
    }),
  },
});
