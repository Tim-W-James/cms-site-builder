import type { PaletteToken } from "@/lib/theme/presets";

/**
 * Colours an editor can customise, as plain data safe for the Studio bundle.
 * `field` is the name in the CMS and `token` the palette colour it replaces.
 */
export const colourOptions = [
  {
    field: "primaryColor",
    token: "primary",
    title: "Brand colour",
    description: "Used for buttons, links and highlighted sections.",
  },
  {
    field: "primaryTextColor",
    token: "primaryForeground",
    title: "Text on the brand colour",
    description:
      "Button labels and text in highlighted sections. Leave blank for white or black, whichever is easier to read.",
  },
  {
    field: "backgroundColor",
    token: "background",
    title: "Background colour",
    description: "The page background.",
  },
  {
    field: "softBackgroundColor",
    token: "muted",
    title: "Soft background colour",
    description:
      "Used for cards, the footer and sections with a soft background. Leave blank for a subtle tint of the background.",
  },
  {
    field: "textColor",
    token: "foreground",
    title: "Text colour",
    description: "The main text colour.",
  },
  {
    field: "headingColor",
    token: "heading",
    title: "Heading colour",
    description: "Leave blank to match the text colour.",
  },
  {
    field: "secondaryTextColor",
    token: "mutedForeground",
    title: "Secondary text colour",
    description:
      "Used for introductions, dates and the footer. Leave blank for a softer version of the text colour.",
  },
  {
    field: "borderColor",
    token: "border",
    title: "Line colour",
    description:
      "Used for borders and dividing lines. Leave blank for a faint version of the text colour.",
  },
] as const satisfies readonly {
  field: string;
  token: PaletteToken;
  title: string;
  description: string;
}[];

export type ColourField = (typeof colourOptions)[number]["field"];
