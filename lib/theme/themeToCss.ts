import { readableForeground } from "@/lib/theme/contrast";
import { fontFamily } from "@/lib/theme/fontOptions";
import type { Palette } from "@/lib/theme/presets";
import { mainPalette, type ResolvedTheme } from "@/lib/theme/resolveTheme";
import { type TextStyle, textRoles } from "@/lib/theme/textStyles";

/**
 * How much of the text colour goes into each shade derived from a palette.
 * `primaryCard` is repeated in the `surface-primary` utility in `globals.css`.
 */
export const shadePercents = {
  muted: 6,
  mutedForeground: 72,
  border: 14,
  primaryCard: 8,
} as const;

const mix = (colour: string, percent: number, base: string) =>
  `color-mix(in oklab, ${colour} ${percent}%, ${base})`;

const declarations = (entries: [string, string][]) =>
  entries.map(([name, value]) => `${name}: ${value};`).join(" ");

/** The colour of text on the brand colour, such as a button's label. */
export const primaryForeground = (palette: Palette) =>
  palette.primaryForeground ?? readableForeground(palette.primary);

/** The `--brand-*` colours for a palette, deriving any that aren't set. */
const paletteDeclarations = (palette: Palette) => {
  const { background, foreground, primary } = palette;
  return declarations([
    ["--brand-background", background],
    ["--brand-foreground", foreground],
    // Unset, headings inherit the colour of the text around them
    ["--brand-heading", palette.heading ?? "initial"],
    ["--brand-primary", primary],
    ["--brand-primary-foreground", primaryForeground(palette)],
    [
      "--brand-muted",
      palette.muted ?? mix(foreground, shadePercents.muted, background),
    ],
    [
      "--brand-muted-foreground",
      palette.mutedForeground ??
        mix(foreground, shadePercents.mutedForeground, background),
    ],
    [
      "--brand-border",
      palette.border ?? mix(foreground, shadePercents.border, background),
    ],
  ]);
};

const percent = 100;

/** The CSS value of each part of a text style, by variable suffix. */
const textStyleValues = (style: TextStyle) => ({
  font: style.font && fontFamily(style.font),
  weight: style.weight,
  size: style.size === undefined ? undefined : style.size / percent,
  tracking:
    style.letterSpacing === undefined
      ? undefined
      : `${style.letterSpacing / percent}em`,
  leading: style.lineHeight,
  case: style.textCase,
});

/** `--type-*` variables for customised text; `globals.css` has the defaults. */
const textStyleDeclarations = (textStyles: ResolvedTheme["textStyles"]) =>
  declarations(
    textRoles.flatMap(({ value: role }) =>
      Object.entries(textStyleValues(textStyles[role] ?? {})).flatMap(
        ([suffix, value]): [string, string][] =>
          value === undefined ? [] : [[`--type-${role}-${suffix}`, `${value}`]],
      ),
    ),
  );

/** The theme in its own colour mode, before any choice by the visitor. */
const baseCss = ({
  colorMode,
  light,
  dark,
  fonts,
  textStyles,
}: ResolvedTheme) => {
  const fontDeclarations = declarations([
    ["--brand-font-body", fontFamily(fonts.body)],
    ["--brand-font-heading", fontFamily(fonts.heading)],
  ]);
  const typeDeclarations = `${fontDeclarations} ${textStyleDeclarations(textStyles)}`;

  switch (colorMode) {
    case "dark":
      return `:root:root { color-scheme: dark; ${paletteDeclarations(dark)} ${typeDeclarations} }`;
    case "system":
      return [
        `:root:root { color-scheme: light dark; ${paletteDeclarations(light)} ${typeDeclarations} }`,
        `@media (prefers-color-scheme: dark) { :root:root { ${paletteDeclarations(dark)} } }`,
      ].join("\n");
    default:
      return `:root:root { color-scheme: light; ${paletteDeclarations(light)} ${typeDeclarations} }`;
  }
};

/**
 * CSS that applies a theme by overriding the `--brand-*` and `--type-*` tokens
 * read by `globals.css`. `:root:root` outranks those defaults regardless of
 * stylesheet order, and a mode the visitor chose outranks the theme's own.
 */
export const themeToCss = (theme: ResolvedTheme) =>
  [
    baseCss(theme),
    ...(["light", "dark"] as const)
      .filter((mode) => theme.hasModeToggle && mode !== theme.colorMode)
      .map(
        (mode) =>
          `:root:root[data-color-mode="${mode}"] { color-scheme: ${mode}; ${paletteDeclarations(theme[mode])} }`,
      ),
  ].join("\n");

/**
 * The browser UI colour (e.g. the mobile address bar) for each colour scheme.
 * Left to the browser when visitors can switch modes, as it can't follow them.
 */
export const themeColors = (theme: ResolvedTheme) => {
  if (theme.hasModeToggle) {
    return [];
  }
  return theme.colorMode === "system"
    ? [
        {
          media: "(prefers-color-scheme: light)",
          color: theme.light.background,
        },
        { media: "(prefers-color-scheme: dark)", color: theme.dark.background },
      ]
    : [{ color: mainPalette(theme).background }];
};
