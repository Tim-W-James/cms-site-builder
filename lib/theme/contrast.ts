const hexColourPattern = /^#[0-9a-f]{6}$/iu;

/** Whether a value is a `#rrggbb` colour, the only format the theme accepts. */
export const isHexColour = (value: unknown): value is string =>
  typeof value === "string" && hexColourPattern.test(value);

const channel = (hex: string, offset: number) => {
  const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return value <= 0.039_28 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance of a `#rrggbb` colour. */
const luminance = (hex: string) =>
  0.2126 * channel(hex, 1) +
  0.7152 * channel(hex, 3) +
  0.0722 * channel(hex, 5);

/** WCAG contrast ratio between two `#rrggbb` colours, from 1 to 21. */
export const contrastRatio = (a: string, b: string) => {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
};

/** WCAG AA minimum contrast for normal-sized text. */
export const minimumTextContrast = 4.5;

const white = "#ffffff";
const nearBlack = "#111111";

/** White or near-black, whichever is easier to read on the given colour. */
export const readableForeground = (background: string) =>
  contrastRatio(background, white) >= contrastRatio(background, nearBlack)
    ? white
    : nearBlack;
