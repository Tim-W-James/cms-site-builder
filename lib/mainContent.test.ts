import { describe, expect, it } from "vitest";
import { linkedSection } from "@/lib/mainContent";

describe("linkedSection", () => {
  it.each([
    ["https://example.com/about#team", "team"],
    ["https://example.com/about", undefined],
    ["https://example.com/about#", undefined],
    ["https://example.com/#team", undefined],
    ["https://other.example/about#team", undefined],
    ["mailto:jane@example.com", undefined],
  ])("of %s is %j", (href, expected) => {
    const current = new URL("https://example.com/about#top");

    expect(linkedSection(new URL(href), current)).toBe(expected);
  });
});
