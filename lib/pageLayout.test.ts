import { describe, expect, it } from "vitest";
import { firstSectionType } from "@/sections/firstSectionType";
import { isBannerWidthFixed } from "@/sections/hero/bannerLayout";

const image = { asset: { _ref: "image-abc-100x100-jpg" } };

describe("firstSectionType", () => {
  it("skips hidden sections", () => {
    const sections = [
      { _type: "heroSection", isHidden: true },
      { _type: "textSection" },
    ];

    expect(firstSectionType(sections)).toBe("textSection");
  });

  it.each([
    ["no sections", undefined],
    ["an empty list", []],
    ["only hidden sections", [{ _type: "heroSection", isHidden: true }]],
  ])("is undefined for %s", (_, sections) => {
    expect(firstSectionType(sections)).toBeUndefined();
  });
});

describe("isBannerWidthFixed", () => {
  it.each([
    ["text over an image", { layout: "overlay", image }, true],
    ["centred text", { layout: "centered", image }, true],
    ["text beside an image", { layout: "split", image }, false],
    ["text beside a missing image", { layout: "split" }, true],
  ])("handles a banner with %s", (_, banner, expected) => {
    expect(isBannerWidthFixed({ _type: "heroSection", ...banner })).toBe(
      expected,
    );
  });

  it("leaves other sections' width alone", () => {
    expect(isBannerWidthFixed({ _type: "textSection" })).toBe(false);
  });
});
