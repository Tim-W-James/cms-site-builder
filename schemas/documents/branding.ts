import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType } from "sanity";

export default defineType({
  name: "branding",
  title: "Branding",
  description: "Your website's logo, colours and fonts.",
  type: "document",
  icon: ColorWheelIcon,
  fields: [
    defineField({
      name: "logo",
      title: "Logo",
      description:
        "Shown in the menu instead of the website name. A wide image with a transparent background works best.",
      type: "image",
    }),
    defineField({
      name: "favicon",
      title: "Browser tab icon",
      description:
        "The small icon in browser tabs and bookmarks. A simple square image works best; leave blank to use the logo. Browsers keep the old icon for a while after it changes.",
      type: "image",
    }),
    defineField({
      name: "theme",
      title: "Theme",
      description:
        "Colours and fonts for the whole website. Use Edit website to preview a change before publishing.",
      type: "theme",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Branding" }),
  },
});
