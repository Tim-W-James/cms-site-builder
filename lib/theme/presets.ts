import type { FontKey } from "@/lib/theme/fontOptions";

/** A colour scheme. Optional colours are derived in `themeToCss` when unset. */
export type Palette = {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground?: string;
  heading?: string;
  muted?: string;
  mutedForeground?: string;
  border?: string;
};

export type PaletteToken = keyof Palette;

export type ThemePreset = {
  title: string;
  value: string;
  light: Palette;
  dark: Palette;
  fonts: { heading: FontKey; body: FontKey };
};

/**
 * Ready-made themes. Every palette is tested to meet WCAG AA for body text
 * and for links in the primary colour.
 */
export const themePresets = [
  {
    title: "Classic",
    value: "classic",
    light: { background: "#ffffff", foreground: "#18181b", primary: "#18181b" },
    dark: { background: "#09090b", foreground: "#fafafa", primary: "#fafafa" },
    fonts: { heading: "inter", body: "inter" },
  },
  {
    title: "Ocean",
    value: "ocean",
    light: { background: "#ffffff", foreground: "#0f172a", primary: "#1d4ed8" },
    dark: { background: "#0b1220", foreground: "#e2e8f0", primary: "#60a5fa" },
    fonts: { heading: "poppins", body: "inter" },
  },
  {
    title: "Forest",
    value: "forest",
    light: { background: "#fbfcf8", foreground: "#1a2e1f", primary: "#15803d" },
    dark: { background: "#0c1410", foreground: "#e3ede6", primary: "#4ade80" },
    fonts: { heading: "dmSans", body: "dmSans" },
  },
  {
    title: "Sunset",
    value: "sunset",
    light: { background: "#fffaf5", foreground: "#2b1a12", primary: "#c2410c" },
    dark: { background: "#1a110c", foreground: "#f5e9e1", primary: "#fb923c" },
    fonts: { heading: "montserrat", body: "nunito" },
  },
  {
    title: "Plum",
    value: "plum",
    light: { background: "#ffffff", foreground: "#1e1029", primary: "#7e22ce" },
    dark: { background: "#140c1a", foreground: "#ede4f3", primary: "#c084fc" },
    fonts: { heading: "spaceGrotesk", body: "inter" },
  },
  {
    title: "Rose",
    value: "rose",
    light: { background: "#fffbfb", foreground: "#2a1116", primary: "#be123c" },
    dark: { background: "#1a0c10", foreground: "#f6e5e9", primary: "#fb7185" },
    fonts: { heading: "lora", body: "sourceSans" },
  },
  {
    title: "Elegant",
    value: "elegant",
    light: { background: "#fdfcf9", foreground: "#1c1917", primary: "#92400e" },
    dark: { background: "#12100c", foreground: "#f1ede6", primary: "#fbbf24" },
    fonts: { heading: "playfairDisplay", body: "sourceSans" },
  },
  {
    title: "Editorial",
    value: "editorial",
    light: { background: "#ffffff", foreground: "#111827", primary: "#0f766e" },
    dark: { background: "#0b1514", foreground: "#e5eeec", primary: "#2dd4bf" },
    fonts: { heading: "merriweather", body: "merriweather" },
  },
] as const satisfies readonly ThemePreset[];

export type ThemePresetKey = (typeof themePresets)[number]["value"];

export const defaultThemePreset: ThemePreset = themePresets[0];

const presetsByKey: ReadonlyMap<string, ThemePreset> = new Map(
  themePresets.map((preset) => [preset.value, preset]),
);

/** A preset by key, falling back to the default for unknown keys. */
export const findThemePreset = (key: unknown): ThemePreset =>
  (typeof key === "string" && presetsByKey.get(key)) || defaultThemePreset;
