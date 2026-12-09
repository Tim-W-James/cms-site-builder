import { isHexColour } from "@/lib/theme/contrast";
import { type FontKey, isFontKey } from "@/lib/theme/fontOptions";
import { findThemePreset, type Palette } from "@/lib/theme/presets";

export const colorModes = [
  { title: "Light", value: "light" },
  { title: "Dark", value: "dark" },
  { title: "Match the visitor's device", value: "system" },
] as const;

export type ColorMode = (typeof colorModes)[number]["value"];

/** The `theme` object from Settings; every field is optional and unvalidated. */
export type ThemeInput =
  | {
      preset?: string | null;
      colorMode?: string | null;
      primaryColor?: string | null;
      backgroundColor?: string | null;
      textColor?: string | null;
      headingFont?: string | null;
      bodyFont?: string | null;
    }
  | null
  | undefined;

export type ResolvedTheme = {
  colorMode: ColorMode;
  light: Palette;
  dark: Palette;
  fonts: { heading: FontKey; body: FontKey };
};

const isColorMode = (value: unknown): value is ColorMode =>
  colorModes.some((mode) => mode.value === value);

const colourOr = (value: unknown, fallback: string) =>
  isHexColour(value) ? value.toLowerCase() : fallback;

const fontOr = (value: unknown, fallback: FontKey) =>
  isFontKey(value) ? value : fallback;

/**
 * Combines the chosen preset with any custom colours and fonts. Custom
 * colours apply in light mode only; dark mode keeps the preset's palette so
 * it stays readable. Anything invalid falls back to the preset, so only
 * known fonts and `#rrggbb` colours ever reach the page's CSS.
 */
export const resolveTheme = (input: ThemeInput): ResolvedTheme => {
  const preset = findThemePreset(input?.preset);
  return {
    colorMode: isColorMode(input?.colorMode) ? input.colorMode : "light",
    light: {
      background: colourOr(input?.backgroundColor, preset.light.background),
      foreground: colourOr(input?.textColor, preset.light.foreground),
      primary: colourOr(input?.primaryColor, preset.light.primary),
    },
    dark: preset.dark,
    fonts: {
      heading: fontOr(input?.headingFont, preset.fonts.heading),
      body: fontOr(input?.bodyFont, preset.fonts.body),
    },
  };
};
