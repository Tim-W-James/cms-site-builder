import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  minimumTextContrast,
  mixColours,
  readableForeground,
} from "@/lib/theme/contrast";
import {
  formatContrast,
  themeContrastChecks,
  themeContrastWarnings,
} from "@/lib/theme/contrastChecks";
import { themePresets } from "@/lib/theme/presets";
import { defaultTheme, resolveTheme } from "@/lib/theme/resolveTheme";
import { themeColors, themeToCss } from "@/lib/theme/themeToCss";

describe("contrastRatio", () => {
  it.each([
    ["#ffffff", "#000000", 21],
    ["#000000", "#ffffff", 21],
    ["#777777", "#777777", 1],
  ])("between %s and %s is %d", (a, b, expected) => {
    expect(contrastRatio(a, b)).toBeCloseTo(expected, 5);
  });

  it("matches the WCAG reference value for #767676 on white", () => {
    expect(contrastRatio("#767676", "#ffffff")).toBeCloseTo(4.54, 2);
  });
});

describe("readableForeground", () => {
  it.each([
    ["#1d4ed8", "#ffffff"],
    ["#fbbf24", "#000000"],
    ["#ffffff", "#000000"],
  ])("on %s is %s", (background, expected) => {
    expect(readableForeground(background)).toBe(expected);
  });

  it("meets WCAG AA on the mid-grey that suits neither", () => {
    expect(
      contrastRatio("#757575", readableForeground("#757575")),
    ).toBeGreaterThanOrEqual(minimumTextContrast);
  });
});

describe("mixColours", () => {
  it.each([
    ["#1d4ed8", 100, "#ffffff", "#1d4ed8"],
    ["#1d4ed8", 0, "#ffffff", "#ffffff"],
    // Half of OKLab's lightness, as in the CSS Color specification
    ["#ffffff", 50, "#000000", "#636363"],
  ])("mixes %s at %d%% into %s as %s", (colour, percent, base, expected) => {
    expect(mixColours(colour, percent, base)).toBe(expected);
  });
});

describe("theme presets", () => {
  it.each(
    themePresets.map(({ value }) => value),
  )("%s is readable in every combination and mode", (preset) => {
    const unreadable = themeContrastChecks(
      resolveTheme({ preset, colorMode: "system" }),
    ).flatMap(({ mode, checks }) =>
      checks
        .filter(({ isReadable }) => !isReadable)
        .map(({ title, surface }) => `${mode}: ${title} on ${surface}`),
    );

    expect(unreadable).toStrictEqual([]);
  });
});

describe("resolveTheme", () => {
  it("uses the default preset in light mode when nothing is set", () => {
    expect(resolveTheme(null)).toStrictEqual({
      colorMode: "light",
      hasModeToggle: false,
      light: {
        background: "#ffffff",
        foreground: "#18181b",
        primary: "#18181b",
      },
      dark: {
        background: "#09090b",
        foreground: "#fafafa",
        primary: "#fafafa",
      },
      fonts: { heading: "inter", body: "inter" },
      textStyles: {},
    });
  });

  it("gives a reset theme the same look as one that was never set", () => {
    expect(resolveTheme(defaultTheme)).toStrictEqual(resolveTheme(null));
  });

  it("applies top-level custom colours to light mode only", () => {
    const theme = resolveTheme({
      preset: "ocean",
      colorMode: "system",
      primaryColor: "#B91C1C",
      headingFont: "lora",
    });

    expect(theme.light.primary).toBe("#b91c1c");
    expect(theme.dark.primary).toBe("#60a5fa");
    expect(theme.fonts).toStrictEqual({ heading: "lora", body: "inter" });
    expect(theme.colorMode).toBe("system");
  });

  it("applies dark colours to dark mode only", () => {
    const theme = resolveTheme({
      preset: "ocean",
      darkColors: { primaryColor: "#FCA5A5", headingColor: "#ffffff" },
    });

    expect(theme.light).toStrictEqual(resolveTheme({ preset: "ocean" }).light);
    expect(theme.dark).toStrictEqual({
      background: "#0b1220",
      foreground: "#e2e8f0",
      primary: "#fca5a5",
      heading: "#ffffff",
    });
  });

  it("keeps only the valid parts of text styles", () => {
    const theme = resolveTheme({
      textStyles: {
        banner: { font: "lora", weight: 800, size: 500, letterSpacing: -2 },
        menu: { font: "comic-sans", weight: 650, textCase: "shouting" },
        button: null,
      },
    });

    expect(theme.textStyles).toStrictEqual({
      banner: { font: "lora", weight: 800, letterSpacing: -2 },
    });
  });

  it.each([
    ["an unknown preset", { preset: "neon" }],
    ["an unknown colour mode", { colorMode: "sepia" }],
    ["a non-hex colour", { primaryColor: "red; } body { display: none" }],
    ["a short hex colour", { backgroundColor: "#fff" }],
    ["an unknown font", { bodyFont: "comic-sans" }],
    ["a non-hex dark colour", { darkColors: { borderColor: "red" } }],
  ])("ignores %s", (_, input) => {
    expect(resolveTheme(input)).toStrictEqual(resolveTheme(null));
  });
});

describe("themeToCss", () => {
  it("sets the light palette, derived shades and fonts", () => {
    const css = themeToCss(resolveTheme({ preset: "ocean" }));

    expect(css).toContain("color-scheme: light;");
    expect(css).toContain("--brand-primary: #1d4ed8;");
    expect(css).toContain("--brand-primary-foreground: #ffffff;");
    expect(css).toContain(
      "--brand-muted: color-mix(in oklab, #0f172a 6%, #ffffff);",
    );
    expect(css).toContain(
      "--brand-font-heading: var(--font-poppins), sans-serif;",
    );
    expect(css).not.toContain("@media");
  });

  it("uses only the dark palette in dark mode", () => {
    const css = themeToCss(
      resolveTheme({ preset: "ocean", colorMode: "dark" }),
    );

    expect(css).toContain("color-scheme: dark;");
    expect(css).toContain("--brand-primary: #60a5fa;");
    expect(css).not.toContain("#1d4ed8");
  });

  it("switches to the dark palette with the visitor's device setting", () => {
    const css = themeToCss(
      resolveTheme({ preset: "ocean", colorMode: "system" }),
    );

    expect(css).toContain("color-scheme: light dark;");
    expect(css).toContain(
      "@media (prefers-color-scheme: dark) { :root:root { --brand-background: #0b1220;",
    );
  });
});

describe("themeToCss with a light and dark switch", () => {
  const lightRule =
    ':root:root[data-color-mode="light"] { color-scheme: light; --brand-background: #ffffff;';
  const darkRule =
    ':root:root[data-color-mode="dark"] { color-scheme: dark; --brand-background: #0b1220;';

  it.each([
    { colorMode: "light", expected: [darkRule] },
    { colorMode: "dark", expected: [lightRule] },
    { colorMode: "system", expected: [lightRule, darkRule] },
  ])("adds the modes a $colorMode theme can switch to", ({
    colorMode,
    expected,
  }) => {
    const css = themeToCss(
      resolveTheme({ preset: "ocean", colorMode, hasModeToggle: true }),
    );

    expect(
      [lightRule, darkRule].filter((rule) => css.includes(rule)),
    ).toStrictEqual(expected);
  });

  it("adds none without the switch", () => {
    expect(themeToCss(resolveTheme({ colorMode: "system" }))).not.toContain(
      "data-color-mode",
    );
  });
});

describe("themeToCss customisation", () => {
  it("uses custom colours in place of derived ones", () => {
    const css = themeToCss(
      resolveTheme({
        primaryTextColor: "#fef3c7",
        softBackgroundColor: "#f5f5f4",
        secondaryTextColor: "#57534e",
        borderColor: "#d6d3d1",
        headingColor: "#1c1917",
      }),
    );

    expect(css).toContain("--brand-primary-foreground: #fef3c7;");
    expect(css).toContain("--brand-muted: #f5f5f4;");
    expect(css).toContain("--brand-muted-foreground: #57534e;");
    expect(css).toContain("--brand-border: #d6d3d1;");
    expect(css).toContain("--brand-heading: #1c1917;");
  });

  it("doesn't carry a light heading colour into dark mode", () => {
    const [, darkCss] = themeToCss(
      resolveTheme({ colorMode: "system", headingColor: "#1c1917" }),
    ).split("@media");

    expect(darkCss).toContain("--brand-heading: initial;");
  });

  it("sets variables for each customised part of a text style", () => {
    const css = themeToCss(
      resolveTheme({
        textStyles: {
          heading: {
            font: "lora",
            weight: 500,
            size: 120,
            letterSpacing: -2,
            lineHeight: 1.3,
            textCase: "uppercase",
          },
          button: { letterSpacing: 0 },
        },
      }),
    );

    expect(css).toContain(
      "--type-heading-font: var(--font-lora), serif; --type-heading-weight: 500; --type-heading-size: 1.2; --type-heading-tracking: -0.02em; --type-heading-leading: 1.3; --type-heading-case: uppercase; --type-button-tracking: 0em;",
    );
  });

  it("sets no text style variables when none are customised", () => {
    expect(themeToCss(resolveTheme(null))).not.toContain("--type-");
  });
});

describe("themeColors", () => {
  it("follows the device setting in system mode", () => {
    expect(themeColors(resolveTheme({ colorMode: "system" }))).toStrictEqual([
      { media: "(prefers-color-scheme: light)", color: "#ffffff" },
      { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    ]);
  });
});

describe("themeColors with a light and dark switch", () => {
  it("leaves the browser UI colour alone", () => {
    expect(themeColors(resolveTheme({ hasModeToggle: true }))).toStrictEqual(
      [],
    );
  });
});

describe("themeContrastWarnings", () => {
  it("has none for a preset", () => {
    expect(
      themeContrastWarnings(resolveTheme({ preset: "forest" })),
    ).toStrictEqual([]);
  });

  it("warns about hard-to-read custom colours in light mode", () => {
    const theme = resolveTheme({
      textColor: "#bbbbbb",
      primaryColor: "#ffff00",
    });

    expect(themeContrastWarnings(theme)).toStrictEqual([
      "In light mode, text is hard to read on the background (contrast 1.9:1; aim for at least 4.5:1).",
      "In light mode, links in the brand colour are hard to read on the background (contrast 1.0:1; aim for at least 4.5:1).",
    ]);
  });

  it("ignores light mode colours when the site is always dark", () => {
    const theme = resolveTheme({ colorMode: "dark", textColor: "#bbbbbb" });

    expect(themeContrastWarnings(theme)).toStrictEqual([]);
  });

  it("checks custom colours against each background they appear on", () => {
    const theme = resolveTheme({
      primaryColor: "#1d4ed8",
      primaryTextColor: "#1d4ed8",
      softBackgroundColor: "#18181b",
      headingColor: "#ffffff",
    });

    expect(themeContrastWarnings(theme)).toStrictEqual([
      "In light mode, headings are hard to read on the background (contrast 1.0:1; aim for at least 4.5:1).",
      "In light mode, text is hard to read on the soft background (contrast 1.0:1; aim for at least 4.5:1).",
      "In light mode, links in the brand colour are hard to read on the soft background (contrast 2.6:1; aim for at least 4.5:1).",
      "In light mode, text is hard to read on the brand colour (contrast 1.0:1; aim for at least 4.5:1).",
    ]);
  });

  it("warns about custom dark colours", () => {
    const theme = resolveTheme({
      colorMode: "dark",
      darkColors: { textColor: "#222222" },
    });

    expect(themeContrastWarnings(theme)).toStrictEqual([
      expect.stringContaining("In dark mode, text is hard to read"),
    ]);
  });

  it("checks both modes when visitors can switch", () => {
    const theme = resolveTheme({
      hasModeToggle: true,
      textColor: "#bbbbbb",
      darkColors: { textColor: "#222222" },
    });

    expect(themeContrastWarnings(theme)).toStrictEqual([
      expect.stringContaining("In light mode, text is hard to read"),
      expect.stringContaining("In dark mode, text is hard to read"),
    ]);
  });

  it("warns when a derived shade fails although the main colour passes", () => {
    const theme = resolveTheme({ textColor: "#6b6b6b" });

    expect(themeContrastWarnings(theme)).toStrictEqual([
      expect.stringContaining(
        "secondary text is hard to read on the background",
      ),
    ]);
  });
});

describe("formatContrast", () => {
  it.each([
    [4.47, "4.4:1"],
    [4.5, "4.5:1"],
    [21, "21.0:1"],
  ])("formats %d as %s", (contrast, expected) => {
    expect(formatContrast(contrast)).toBe(expected);
  });
});
