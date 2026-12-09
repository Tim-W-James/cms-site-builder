import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineType } from "sanity";
import { headingField, introField, styleField } from "@/sections/fields";

export default defineType({
  name: "contactSection",
  title: "Contact details",
  description:
    "Your email, phone and social media links from Settings, shown prominently.",
  type: "object",
  icon: EnvelopeIcon,
  fields: [
    headingField('e.g. "Get in touch"'),
    introField(),
    styleField({ width: "narrow" }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title ?? "Contact details",
      subtitle: "Contact details from Settings",
    }),
  },
});
