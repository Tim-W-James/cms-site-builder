import { describe, expect, it } from "vitest";
import {
  readAnchors,
  validateAnchor,
  validateSectionLink,
} from "@/lib/sectionAnchor";

describe("readAnchors", () => {
  it("lists the link names of sections that have one", () => {
    expect(
      readAnchors([{ anchor: "pricing" }, {}, null, { anchor: "contact" }]),
    ).toStrictEqual(["pricing", "contact"]);
  });

  it.each([undefined, null, "pricing"])("is empty for %j", (sections) => {
    expect(readAnchors(sections)).toStrictEqual([]);
  });
});

describe("validateAnchor", () => {
  it.each([
    [undefined, []],
    ["our-prices", ["our-prices", "contact"]],
  ])("accepts %j", (anchor, pageAnchors) => {
    expect(validateAnchor(anchor, pageAnchors)).toBe(true);
  });

  it.each([
    ["Our prices", ["Our prices"]],
    ["#pricing", ["#pricing"]],
    ["pricing", ["pricing", "pricing"]],
  ])("rejects %j among %j", (anchor, pageAnchors) => {
    expect(validateAnchor(anchor, pageAnchors)).toBeTypeOf("string");
  });
});

describe("validateSectionLink", () => {
  it("accepts a section on the page", () => {
    expect(validateSectionLink("pricing", ["pricing"])).toBe(true);
  });

  it("lists the page's link names when there's no match", () => {
    expect(validateSectionLink("prices", ["pricing", "contact"])).toContain(
      "pricing, contact",
    );
  });

  it("explains when the page has no link names", () => {
    expect(validateSectionLink("pricing", [])).toBeTypeOf("string");
  });
});
