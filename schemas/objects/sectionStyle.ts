import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType, type Path } from "sanity";
import { isBannerWidthFixed } from "@/sections/hero/bannerLayout";

export const sectionBackgrounds = [
  { title: "Plain", value: "default" },
  { title: "Soft", value: "muted" },
  { title: "Brand colour", value: "primary" },
] as const;

export const sectionWidths = [
  { title: "Narrow", value: "narrow" },
  { title: "Normal", value: "normal" },
  { title: "Wide", value: "wide" },
  { title: "Full width", value: "full" },
] as const;

/** The section an appearance option belongs to, from the option's own path. */
const sectionAt = (document: unknown, [field, item]: Path): unknown => {
  const sections =
    typeof document === "object" && document !== null
      ? Object.entries(document).find(([name]) => name === field)?.[1]
      : undefined;
  return Array.isArray(sections) && typeof item === "object" && "_key" in item
    ? sections.find((section) => section?._key === item._key)
    : undefined;
};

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
      description: "Colours come from the theme in Branding.",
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
      description:
        "Narrow suits text; Wide suits grids of cards or images. Full width reaches the edges of the screen, which suits galleries, videos and maps.",
      type: "string",
      options: {
        list: [...sectionWidths],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "normal",
      hidden: ({ document, path }) =>
        isBannerWidthFixed(sectionAt(document, path)),
    }),
  ],
});
