import { type FontKey, isFontKey } from "@/lib/theme/fontOptions";

/**
 * Kinds of text an editor can style, as plain data safe for the Studio bundle.
 * Each `value` names the `--type-<value>-*` variables read by `globals.css`.
 */
export const textRoles = [
  {
    title: "Website name",
    value: "wordmark",
    description: "Shown in the menu when there's no logo.",
  },
  {
    title: "Menu",
    value: "menu",
    description: "Links in the menu.",
  },
  {
    title: "Banner heading",
    value: "banner",
    description: "The large heading in a Banner section.",
  },
  {
    title: "Page title",
    value: "title",
    description: "The title at the top of pages, blog posts and projects.",
  },
  {
    title: "Section headings",
    value: "heading",
    description: "The heading of each section, and headings within text.",
  },
  {
    title: "Small headings",
    value: "subheading",
    description:
      "The titles of cards and timeline entries, and subheadings within text.",
  },
  {
    title: "Text",
    value: "body",
    description: "Paragraphs and everything not listed here.",
  },
  {
    title: "Buttons",
    value: "button",
    description: "The labels on buttons.",
  },
] as const;

export type TextRole = (typeof textRoles)[number]["value"];

export const fontWeights = [
  { title: "Light", value: 300 },
  { title: "Regular", value: 400 },
  { title: "Medium", value: 500 },
  { title: "Semi-bold", value: 600 },
  { title: "Bold", value: 700 },
  { title: "Extra bold", value: 800 },
] as const;

type FontWeight = (typeof fontWeights)[number]["value"];

export const textCases = [
  { title: "As typed", value: "none" },
  { title: "UPPERCASE", value: "uppercase" },
  { title: "lowercase", value: "lowercase" },
  { title: "Capitalise Each Word", value: "capitalize" },
] as const;

type TextCase = (typeof textCases)[number]["value"];

type Range = { min: number; max: number };

/**
 * Accepted ranges. Size is a percentage of the usual size, letter spacing a
 * percentage of the text size, and line height a multiple of the text size.
 */
export const textStyleRanges = {
  size: { min: 50, max: 200 },
  letterSpacing: { min: -10, max: 50 },
  lineHeight: { min: 0.8, max: 3 },
} as const satisfies Record<string, Range>;

/** A text style from Branding; every field is optional and unvalidated. */
export type TextStyleInput = {
  font?: string | null;
  weight?: number | null;
  size?: number | null;
  letterSpacing?: number | null;
  lineHeight?: number | null;
  textCase?: string | null;
};

/** The parts of a text style that differ from the theme's usual look. */
export type TextStyle = {
  font?: FontKey;
  weight?: FontWeight;
  size?: number;
  letterSpacing?: number;
  lineHeight?: number;
  textCase?: TextCase;
};

const isFontWeight = (value: unknown): value is FontWeight =>
  fontWeights.some((weight) => weight.value === value);

const isTextCase = (value: unknown): value is TextCase =>
  textCases.some((textCase) => textCase.value === value);

const isWithin = (value: unknown, { min, max }: Range): value is number =>
  typeof value === "number" && value >= min && value <= max;

/** Keeps only the valid parts of a text style. */
export const resolveTextStyle = ({
  font,
  weight,
  size,
  letterSpacing,
  lineHeight,
  textCase,
}: TextStyleInput): TextStyle => ({
  ...(isFontKey(font) ? { font } : {}),
  ...(isFontWeight(weight) ? { weight } : {}),
  ...(isWithin(size, textStyleRanges.size) ? { size } : {}),
  ...(isWithin(letterSpacing, textStyleRanges.letterSpacing)
    ? { letterSpacing }
    : {}),
  ...(isWithin(lineHeight, textStyleRanges.lineHeight) ? { lineHeight } : {}),
  ...(isTextCase(textCase) ? { textCase } : {}),
});
