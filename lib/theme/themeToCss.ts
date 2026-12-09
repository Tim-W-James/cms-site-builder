import {
  contrastRatio,
  minimumTextContrast,
  readableForeground,
} from "@/lib/theme/contrast";
import { fontFamily } from "@/lib/theme/fontOptions";
import type { Palette } from "@/lib/theme/presets";
import type { ResolvedTheme } from "@/lib/theme/resolveTheme";

const mix = (colour: string, percent: number, base: string) =>
  `color-mix(in oklab, ${colour} ${percent}%, ${base})`;

const declarations = (entries: [string, string][]) =>
  entries.map(([name, value]) => `${name}: ${value};`).join(" ");

/** The `--brand-*` colours for a palette, deriving the subtler shades. */
const paletteDeclarations = ({ background, foreground, primary }: Palette) =>
  declarations([
    ["--brand-background", background],
    ["--brand-foreground", foreground],
    ["--brand-primary", primary],
    ["--brand-primary-foreground", readableForeground(primary)],
    ["--brand-muted", mix(foreground, 6, background)],
    ["--brand-muted-foreground", mix(foreground, 72, background)],
    ["--brand-border", mix(foreground, 14, background)],
  ]);

/**
 * CSS that applies a theme by overriding the `--brand-*` tokens declared in
 * `globals.css`. `:root:root` outranks those defaults regardless of
 * stylesheet order.
 */
export const themeToCss = ({
  colorMode,
  light,
  dark,
  fonts,
}: ResolvedTheme) => {
  const fontDeclarations = declarations([
    ["--brand-font-body", fontFamily(fonts.body)],
    ["--brand-font-heading", fontFamily(fonts.heading)],
  ]);

  switch (colorMode) {
    case "dark":
      return `:root:root { color-scheme: dark; ${paletteDeclarations(dark)} ${fontDeclarations} }`;
    case "system":
      return [
        `:root:root { color-scheme: light dark; ${paletteDeclarations(light)} ${fontDeclarations} }`,
        `@media (prefers-color-scheme: dark) { :root:root { ${paletteDeclarations(dark)} } }`,
      ].join("\n");
    default:
      return `:root:root { color-scheme: light; ${paletteDeclarations(light)} ${fontDeclarations} }`;
  }
};

/** The browser UI colour (e.g. the mobile address bar) for each colour scheme. */
export const themeColors = ({ colorMode, light, dark }: ResolvedTheme) =>
  colorMode === "system"
    ? [
        { media: "(prefers-color-scheme: light)", color: light.background },
        { media: "(prefers-color-scheme: dark)", color: dark.background },
      ]
    : [{ color: colorMode === "dark" ? dark.background : light.background }];

const ratio = (value: number) => `${value.toFixed(1)}:1`;

const paletteWarnings = (
  mode: string,
  { background, foreground, primary }: Palette,
) => {
  const textContrast = contrastRatio(foreground, background);
  const linkContrast = contrastRatio(primary, background);
  return [
    ...(textContrast < minimumTextContrast
      ? [
          `In ${mode} mode, text is hard to read on the background (contrast ${ratio(textContrast)}; aim for at least 4.5:1).`,
        ]
      : []),
    ...(linkContrast < minimumTextContrast
      ? [
          `In ${mode} mode, links in the brand colour are hard to read on the background (contrast ${ratio(linkContrast)}; aim for at least 4.5:1).`,
        ]
      : []),
  ];
};

/** Plain-English warnings for colour combinations below WCAG AA. */
export const themeContrastWarnings = (theme: ResolvedTheme) => [
  ...(theme.colorMode === "dark" ? [] : paletteWarnings("light", theme.light)),
  ...(theme.colorMode === "light" ? [] : paletteWarnings("dark", theme.dark)),
];
