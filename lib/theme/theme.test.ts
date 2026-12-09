import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  minimumTextContrast,
  readableForeground,
} from "@/lib/theme/contrast";
import { themePresets } from "@/lib/theme/presets";
import { resolveTheme } from "@/lib/theme/resolveTheme";
import {
  themeColors,
  themeContrastWarnings,
  themeToCss,
} from "@/lib/theme/themeToCss";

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
    ["#fbbf24", "#111111"],
    ["#ffffff", "#111111"],
  ])("on %s is %s", (background, expected) => {
    expect(readableForeground(background)).toBe(expected);
  });
});

describe("theme presets", () => {
  it.each(
    themePresets.flatMap((preset) =>
      (["light", "dark"] as const).map((mode) => ({
        name: `${preset.title} (${mode})`,
        palette: preset[mode],
      })),
    ),
  )("$name meets WCAG AA for text and links", ({ palette }) => {
    expect(
      contrastRatio(palette.foreground, palette.background),
    ).toBeGreaterThanOrEqual(minimumTextContrast);
    expect(
      contrastRatio(palette.primary, palette.background),
    ).toBeGreaterThanOrEqual(minimumTextContrast);
  });
});

describe("resolveTheme", () => {
  it("uses the default preset in light mode when nothing is set", () => {
    expect(resolveTheme(null)).toStrictEqual({
      colorMode: "light",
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
    });
  });

  it("applies custom colours and fonts to light mode only", () => {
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

  it.each([
    ["an unknown preset", { preset: "neon" }],
    ["an unknown colour mode", { colorMode: "sepia" }],
    ["a non-hex colour", { primaryColor: "red; } body { display: none" }],
    ["a short hex colour", { backgroundColor: "#fff" }],
    ["an unknown font", { bodyFont: "comic-sans" }],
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

describe("themeColors", () => {
  it("follows the device setting in system mode", () => {
    expect(themeColors(resolveTheme({ colorMode: "system" }))).toStrictEqual([
      { media: "(prefers-color-scheme: light)", color: "#ffffff" },
      { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    ]);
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
      "In light mode, links in the brand colour are hard to read on the background (contrast 1.1:1; aim for at least 4.5:1).",
    ]);
  });

  it("ignores light mode colours when the site is always dark", () => {
    const theme = resolveTheme({ colorMode: "dark", textColor: "#bbbbbb" });

    expect(themeContrastWarnings(theme)).toStrictEqual([]);
  });
});
