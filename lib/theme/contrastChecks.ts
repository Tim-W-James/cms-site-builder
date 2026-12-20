import {
  contrastRatio,
  minimumTextContrast,
  mixColours,
} from "@/lib/theme/contrast";
import type { Palette } from "@/lib/theme/presets";
import { isModeUsed, type ResolvedTheme } from "@/lib/theme/resolveTheme";
import { primaryForeground, shadePercents } from "@/lib/theme/themeToCss";

/** A text and background colour shown together, and whether they're readable. */
export type ContrastCheck = {
  title: string;
  /** The same, worded for the middle of a sentence. */
  subject: string;
  surface: string;
  colour: string;
  background: string;
  contrast: number;
  isReadable: boolean;
  /**
   * Whether it fails only because the colours it's derived from do, so fixing
   * those may be enough.
   */
  isKnockOn: boolean;
};

type Pair = Omit<ContrastCheck, "contrast" | "isReadable" | "isKnockOn">;

const isReadable = (colour: string, background: string) =>
  contrastRatio(colour, background) >= minimumTextContrast;

/** Checks a pair, given the pairs its colours are derived from. */
const check = (pair: Pair, sources: [string, string][]): ContrastCheck => {
  const isPairReadable = isReadable(pair.colour, pair.background);
  return {
    ...pair,
    contrast: contrastRatio(pair.colour, pair.background),
    isReadable: isPairReadable,
    isKnockOn:
      !isPairReadable && sources.some((source) => !isReadable(...source)),
  };
};

/** Every text colour on every surface that a palette produces. */
const paletteChecks = (palette: Palette): ContrastCheck[] => {
  const { background, foreground, primary, heading } = palette;
  const onPrimary = primaryForeground(palette);
  const texts = [
    { title: "Text", subject: "text is", colour: foreground },
    ...(heading
      ? [{ title: "Headings", subject: "headings are", colour: heading }]
      : []),
    {
      title: "Secondary text",
      subject: "secondary text is",
      colour:
        palette.mutedForeground ??
        mixColours(foreground, shadePercents.mutedForeground, background),
      source: palette.mutedForeground ? undefined : foreground,
    },
    {
      title: "Links",
      subject: "links in the brand colour are",
      colour: primary,
    },
  ];
  const surfaces = [
    { surface: "the background", background },
    {
      surface: "the soft background",
      background:
        palette.muted ??
        mixColours(foreground, shadePercents.muted, background),
      source: palette.muted ? undefined : background,
    },
  ];
  return [
    ...surfaces.flatMap(({ source: surfaceSource, ...surface }) =>
      texts.map(({ source: textSource, ...text }) =>
        check({ ...text, ...surface }, [
          ...(textSource
            ? [[textSource, surface.background] satisfies [string, string]]
            : []),
          ...(surfaceSource
            ? [[text.colour, surfaceSource] satisfies [string, string]]
            : []),
        ]),
      ),
    ),
    check(
      {
        title: "Text",
        subject: "text is",
        surface: "the brand colour",
        colour: onPrimary,
        background: primary,
      },
      [],
    ),
    check(
      {
        title: "Text",
        subject: "text is",
        surface: "cards in brand colour sections",
        colour: onPrimary,
        background: mixColours(onPrimary, shadePercents.primaryCard, primary),
      },
      [[onPrimary, primary]],
    ),
  ];
};

/** Contrast checks for each colour mode that visitors can see. */
export const themeContrastChecks = (theme: ResolvedTheme) =>
  (["light", "dark"] as const)
    .filter((mode) => isModeUsed(theme, mode))
    .map((mode) => ({ mode, checks: paletteChecks(theme[mode]) }));

/** A contrast ratio as WCAG writes it, e.g. "4.5:1", never rounded up to a pass. */
export const formatContrast = (contrast: number) =>
  `${(Math.floor(contrast * 10) / 10).toFixed(1)}:1`;

/** Plain-English warnings for colour combinations below WCAG AA. */
export const themeContrastWarnings = (theme: ResolvedTheme) =>
  themeContrastChecks(theme).flatMap(({ mode, checks }) =>
    checks
      .filter((result) => !(result.isReadable || result.isKnockOn))
      .map(
        ({ subject, surface, contrast }) =>
          `In ${mode} mode, ${subject} hard to read on ${surface} (contrast ${formatContrast(contrast)}; aim for at least 4.5:1).`,
      ),
  );
