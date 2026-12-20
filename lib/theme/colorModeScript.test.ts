import { describe, expect, it } from "vitest";
import { colorModeScript } from "@/lib/theme/colorModeScript";

/** Runs the pre-paint script on a page whose theme uses the device setting. */
const modeAfterScript = (getItem: () => string | null) => {
  const documentElement = { dataset: { colorMode: "system" } };
  // biome-ignore lint/nursery/noImpliedEval: runs our own constant script, which only exists as a string
  const runScript = new Function("document", "localStorage", colorModeScript);
  runScript({ documentElement }, { getItem });
  return documentElement.dataset.colorMode;
};

describe("colorModeScript", () => {
  it.each([
    ["applies a saved light mode", "light", "light"],
    ["applies a saved dark mode", "dark", "dark"],
    ["keeps the theme's mode when nothing is saved", null, "system"],
    ["ignores an unknown saved value", "sepia", "system"],
  ])("%s", (_, saved, expected) => {
    expect(modeAfterScript(() => saved)).toBe(expected);
  });

  it("keeps the theme's mode when storage is blocked", () => {
    expect(
      modeAfterScript(() => {
        throw new Error("Storage is blocked");
      }),
    ).toBe("system");
  });
});
