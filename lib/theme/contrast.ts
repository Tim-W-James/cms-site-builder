const hexColourPattern = /^#[0-9a-f]{6}$/iu;

/** Whether a value is a `#rrggbb` colour, the only format the theme accepts. */
export const isHexColour = (value: unknown): value is string =>
  typeof value === "string" && hexColourPattern.test(value);

/** A channel of a `#rrggbb` colour as linear light, from 0 to 1. */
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
const black = "#000000";

/**
 * White or black, whichever is easier to read on the given colour. One of them
 * always meets WCAG AA, which a softer black wouldn't on mid-tones.
 */
export const readableForeground = (background: string) =>
  contrastRatio(background, white) >= contrastRatio(background, black)
    ? white
    : black;

type Triple = [number, number, number];

const toOklab = (hex: string): Triple => {
  const [r, g, b] = [channel(hex, 1), channel(hex, 3), channel(hex, 5)];
  const l = Math.cbrt(0.412_221 * r + 0.536_333 * g + 0.051_446 * b);
  const m = Math.cbrt(0.211_903 * r + 0.6807 * g + 0.107_397 * b);
  const s = Math.cbrt(0.088_302 * r + 0.281_719 * g + 0.629_979 * b);
  return [
    0.210_454 * l + 0.793_618 * m - 0.004_072 * s,
    1.977_998 * l - 2.428_592 * m + 0.450_594 * s,
    0.025_904 * l + 0.782_772 * m - 0.808_676 * s,
  ];
};

/** Linear light, from 0 to 1, as two hex digits. */
const toHexChannel = (linear: number) => {
  const value =
    linear <= 0.003_130_8
      ? linear * 12.92
      : 1.055 * linear ** (1 / 2.4) - 0.055;
  const byte = Math.round(Math.min(1, Math.max(0, value)) * 255);
  return byte.toString(16).padStart(2, "0");
};

const fromOklab = ([lightness, a, b]: Triple) => {
  const l = (lightness + 0.396_338 * a + 0.215_804 * b) ** 3;
  const m = (lightness - 0.105_561 * a - 0.063_854 * b) ** 3;
  const s = (lightness - 0.089_484 * a - 1.291_486 * b) ** 3;
  return `#${[
    4.076_742 * l - 3.307_712 * m + 0.230_97 * s,
    -1.268_438 * l + 2.609_757 * m - 0.341_319 * s,
    -0.004_196 * l - 0.703_419 * m + 1.707_615 * s,
  ]
    .map(toHexChannel)
    .join("")}`;
};

/**
 * Two `#rrggbb` colours mixed as CSS does for
 * `color-mix(in oklab, colour percent%, base)`.
 */
export const mixColours = (colour: string, percent: number, base: string) => {
  const weight = percent / 100;
  const [l1, a1, b1] = toOklab(colour);
  const [l2, a2, b2] = toOklab(base);
  const blend = (x: number, y: number) => x * weight + y * (1 - weight);
  return fromOklab([blend(l1, l2), blend(a1, a2), blend(b1, b2)]);
};
