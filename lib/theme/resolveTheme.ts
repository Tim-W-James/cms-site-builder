import { type ColourField, colourOptions } from "@/lib/theme/colourOptions";
import { isHexColour } from "@/lib/theme/contrast";
import { type FontKey, isFontKey } from "@/lib/theme/fontOptions";
import {
  defaultThemePreset,
  findThemePreset,
  type Palette,
  type PaletteToken,
} from "@/lib/theme/presets";
import {
  resolveTextStyle,
  type TextRole,
  type TextStyle,
  type TextStyleInput,
  textRoles,
} from "@/lib/theme/textStyles";

export const colorModes = [
  { title: "Light", value: "light" },
  { title: "Dark", value: "dark" },
  { title: "Match the visitor's device", value: "system" },
] as const;

export type ColorMode = (typeof colorModes)[number]["value"];

/** The theme of a new site, and the one it's reset to. */
export const defaultTheme = {
  preset: defaultThemePreset.value,
  colorMode: "light",
  hasModeToggle: false,
} as const satisfies {
  preset: string;
  colorMode: ColorMode;
  hasModeToggle: boolean;
};

type ColoursInput = Partial<Record<ColourField, string | null>>;

/**
 * The `theme` object from Branding; every field is optional and unvalidated.
 * Colours at the top level are for light mode.
 */
export type ThemeInput =
  | (ColoursInput & {
      preset?: string | null;
      colorMode?: string | null;
      hasModeToggle?: boolean | null;
      darkColors?: ColoursInput | null;
      headingFont?: string | null;
      bodyFont?: string | null;
      textStyles?: Partial<Record<TextRole, TextStyleInput | null>> | null;
    })
  | null
  | undefined;

export type ResolvedTheme = {
  /** The mode visitors see until they choose one, if they can. */
  colorMode: ColorMode;
  hasModeToggle: boolean;
  light: Palette;
  dark: Palette;
  fonts: { heading: FontKey; body: FontKey };
  textStyles: Partial<Record<TextRole, TextStyle>>;
};

const isColorMode = (value: unknown): value is ColorMode =>
  colorModes.some((mode) => mode.value === value);

const resolvePalette = (
  input: ColoursInput | null | undefined,
  preset: Palette,
): Palette => {
  const custom: Partial<Record<PaletteToken, string>> = Object.fromEntries(
    colourOptions.flatMap(({ field, token }) => {
      const colour = input?.[field];
      return isHexColour(colour) ? [[token, colour.toLowerCase()]] : [];
    }),
  );
  return { ...preset, ...custom };
};

const resolveTextStyles = (
  input: NonNullable<ThemeInput>["textStyles"],
): ResolvedTheme["textStyles"] =>
  Object.fromEntries(
    textRoles.flatMap(({ value: role }) => {
      const style = resolveTextStyle(input?.[role] ?? {});
      return Object.keys(style).length > 0 ? [[role, style]] : [];
    }),
  );

const fontOr = (value: unknown, fallback: FontKey) =>
  isFontKey(value) ? value : fallback;

/**
 * Combines the chosen preset with any custom colours, fonts and text styles.
 * Light and dark mode are customised separately, so a colour chosen for one
 * can't make the other unreadable. Anything invalid falls back to the preset,
 * so only known options, in-range numbers and `#rrggbb` colours ever reach
 * the page's CSS.
 */
export const resolveTheme = (input: ThemeInput): ResolvedTheme => {
  const preset = findThemePreset(input?.preset);
  return {
    colorMode: isColorMode(input?.colorMode)
      ? input.colorMode
      : defaultTheme.colorMode,
    hasModeToggle: input?.hasModeToggle ?? defaultTheme.hasModeToggle,
    light: resolvePalette(input, preset.light),
    dark: resolvePalette(input?.darkColors, preset.dark),
    fonts: {
      heading: fontOr(input?.headingFont, preset.fonts.heading),
      body: fontOr(input?.bodyFont, preset.fonts.body),
    },
    textStyles: resolveTextStyles(input?.textStyles),
  };
};

/** Whether any visitor can see the theme in a mode. */
export const isModeUsed = (
  { colorMode, hasModeToggle }: ResolvedTheme,
  mode: "light" | "dark",
) => hasModeToggle || colorMode === "system" || colorMode === mode;

/** The palette to use where only one can be, such as in a share image. */
export const mainPalette = ({ colorMode, light, dark }: ResolvedTheme) =>
  colorMode === "dark" ? dark : light;
