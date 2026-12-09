import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType } from "sanity";

export const sectionBackgrounds = [
  { title: "Plain", value: "default" },
  { title: "Soft", value: "muted" },
  { title: "Brand colour", value: "primary" },
] as const;

export const sectionWidths = [
  { title: "Narrow", value: "narrow" },
  { title: "Normal", value: "normal" },
  { title: "Wide", value: "wide" },
] as const;

/** Appearance options shared by every section, limited to the site's theme. */
export default defineType({
  name: "sectionStyle",
  title: "Appearance",
  type: "object",
  icon: ColorWheelIcon,
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "background",
      title: "Background",
      description: "Colours come from the theme in Settings.",
      type: "string",
      options: {
        list: [...sectionBackgrounds],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "default",
    }),
    defineField({
      name: "width",
      title: "Content width",
      description: "Narrow suits text; Wide suits grids of cards or images.",
      type: "string",
      options: {
        list: [...sectionWidths],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "normal",
    }),
  ],
});
