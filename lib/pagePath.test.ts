import { describe, expect, it } from "vitest";
import { readPath, slugify, validatePagePath } from "@/lib/pagePath";

describe("slugify", () => {
  it.each([
    ["About Us", "about-us"],
    ["Café & Bar", "cafe-bar"],
    ["  What's new?  ", "what-s-new"],
    ["Services -- 2026", "services-2026"],
    ["!!!", ""],
  ])("converts %j to %j", (title, expected) => {
    expect(slugify(title)).toBe(expected);
  });

  it("limits paths to 96 characters without a trailing hyphen", () => {
    const title = `${"a".repeat(95)} b`;

    expect(slugify(title)).toBe("a".repeat(95));
  });
});

describe("validatePagePath", () => {
  it.each(["about", "about-us", "2026-recap"])("accepts %j", (path) => {
    expect(validatePagePath(path)).toBe(true);
  });

  it.each([
    [undefined, "Add a path so the page has a web address."],
    [
      "About",
      "Use only lowercase letters, numbers and single hyphens, e.g. about-us.",
    ],
    [
      "about/us",
      "Use only lowercase letters, numbers and single hyphens, e.g. about-us.",
    ],
    [
      "about--us",
      "Use only lowercase letters, numbers and single hyphens, e.g. about-us.",
    ],
    ["studio", '"studio" is used by the website itself. Choose another path.'],
  ])("rejects %j", (path, message) => {
    expect(validatePagePath(path)).toBe(message);
  });
});

describe("readPath", () => {
  it.each([
    [{ path: { current: "about" } }, "about"],
    [{ path: {} }, undefined],
    [{ title: "About" }, undefined],
    [null, undefined],
  ])("reads %j as %j", (document, expected) => {
    expect(readPath(document)).toBe(expected);
  });
});
