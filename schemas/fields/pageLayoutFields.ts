import { defineField } from "sanity";
import { firstSectionType } from "@/sections/firstSectionType";

/** Where the page's title goes, or whether it's shown at all. */
const pageHeadingField = (group?: string) =>
  defineField({
    name: "headingLayout",
    title: "Page heading",
    description:
      "How the title appears at the top of the page. A hidden heading is still read out by screen readers and used by search engines. Pages that start with a Banner use its heading instead.",
    type: "string",
    group,
    options: {
      list: [
        { title: "Left, in line with the first section", value: "left" },
        { title: "Centred", value: "centered" },
        { title: "Hidden", value: "hidden" },
      ],
      layout: "radio",
    },
    initialValue: "left",
    hidden: ({ document }) =>
      firstSectionType(document?.sections) === "heroSection",
  });

/** Lets a page's content reach the edges of the screen. */
const fullWidthField = (group?: string) =>
  defineField({
    name: "isFullWidth",
    title: "Use the full width of the screen",
    description:
      "Spreads the title and sections to the edges of wide screens. Sections with a Narrow content width keep their shorter lines. To widen a single section, use Content width under its Appearance instead.",
    type: "boolean",
    group,
    initialValue: false,
  });

/** Options for how a page built from sections is laid out. */
export const pageLayoutFields = (group?: string) => [
  pageHeadingField(group),
  fullWidthField(group),
];
