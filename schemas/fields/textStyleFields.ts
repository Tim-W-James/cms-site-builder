import { defineField } from "sanity";
import { fontOptions } from "@/lib/theme/fontOptions";
import {
  fontWeights,
  type TextRole,
  textCases,
  textStyleRanges,
} from "@/lib/theme/textStyles";

const rangeField = (
  name: keyof typeof textStyleRanges,
  title: string,
  description: string,
) => {
  const { min, max } = textStyleRanges[name];
  return defineField({
    name,
    title,
    description,
    type: "number",
    validation: (rule) =>
      rule.min(min).max(max).error(`Use a number from ${min} to ${max}.`),
  });
};

const fontField = defineField({
  name: "font",
  title: "Font",
  type: "string",
  options: {
    list: fontOptions.map(({ title, value }) => ({ title, value })),
  },
});

/** The options for styling one kind of text. */
export const textStyleFields = (role: TextRole) => [
  // Body text already has a font of its own: the theme's "Text font"
  ...(role === "body" ? [] : [fontField]),
  defineField({
    name: "weight",
    title: "Weight",
    description: "Fonts without the chosen weight use their closest one.",
    type: "number",
    options: { list: [...fontWeights] },
  }),
  rangeField(
    "size",
    "Size (%)",
    "Compared with the usual size, e.g. 120 for slightly larger.",
  ),
  rangeField(
    "letterSpacing",
    "Letter spacing (%)",
    "Extra space between letters, e.g. 5 to spread them out or -2 to tighten them.",
  ),
  rangeField(
    "lineHeight",
    "Line spacing",
    "Space between lines as a multiple of the text size, e.g. 1.5.",
  ),
  defineField({
    name: "textCase",
    title: "Capitals",
    type: "string",
    options: { list: [...textCases] },
  }),
];
