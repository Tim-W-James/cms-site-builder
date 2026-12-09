/**
 * Fonts an editor can choose, as plain data safe for the Studio bundle. Each
 * `cssVariable` must match the `variable` of the same font in
 * `app/(site)/fonts.ts`, where the fonts themselves are loaded.
 */
export const fontOptions = [
  {
    title: "Inter",
    value: "inter",
    cssVariable: "--font-inter",
    fallback: "sans-serif",
  },
  {
    title: "DM Sans",
    value: "dmSans",
    cssVariable: "--font-dm-sans",
    fallback: "sans-serif",
  },
  {
    title: "Montserrat",
    value: "montserrat",
    cssVariable: "--font-montserrat",
    fallback: "sans-serif",
  },
  {
    title: "Nunito",
    value: "nunito",
    cssVariable: "--font-nunito",
    fallback: "sans-serif",
  },
  {
    title: "Poppins",
    value: "poppins",
    cssVariable: "--font-poppins",
    fallback: "sans-serif",
  },
  {
    title: "Source Sans",
    value: "sourceSans",
    cssVariable: "--font-source-sans",
    fallback: "sans-serif",
  },
  {
    title: "Space Grotesk",
    value: "spaceGrotesk",
    cssVariable: "--font-space-grotesk",
    fallback: "sans-serif",
  },
  {
    title: "Lora",
    value: "lora",
    cssVariable: "--font-lora",
    fallback: "serif",
  },
  {
    title: "Merriweather",
    value: "merriweather",
    cssVariable: "--font-merriweather",
    fallback: "serif",
  },
  {
    title: "Playfair Display",
    value: "playfairDisplay",
    cssVariable: "--font-playfair-display",
    fallback: "serif",
  },
] as const;

export type FontKey = (typeof fontOptions)[number]["value"];

const fontsByKey: ReadonlyMap<string, (typeof fontOptions)[number]> = new Map(
  fontOptions.map((font) => [font.value, font]),
);

export const isFontKey = (value: unknown): value is FontKey =>
  typeof value === "string" && fontsByKey.has(value);

/** The CSS `font-family` value for a font, with a generic fallback. */
export const fontFamily = (key: FontKey) => {
  const font = fontsByKey.get(key);
  return font ? `var(${font.cssVariable}), ${font.fallback}` : "sans-serif";
};

export const fontTitle = (key: FontKey) => fontsByKey.get(key)?.title ?? key;
