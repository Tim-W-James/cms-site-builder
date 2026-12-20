import { describe, expect, it } from "vitest";
import { filterByTag, listTags } from "@/lib/tags";

const posts = [
  { id: "new", tags: ["Weddings", "Black & White"] },
  { id: "middle", tags: null },
  { id: "old", tags: ["weddings", "写真"] },
];

describe("listTags", () => {
  it("merges spellings, keeps the first and skips tags without an address", () => {
    expect(listTags(posts)).toStrictEqual([
      { name: "Black & White", slug: "black-white" },
      { name: "Weddings", slug: "weddings" },
    ]);
  });
});

describe("filterByTag", () => {
  it.each([
    ["weddings", ["new", "old"]],
    ["black-white", ["new"]],
    ["unused", []],
  ])("finds items tagged %s", (slug, expected) => {
    expect(filterByTag(posts, slug).map(({ id }) => id)).toStrictEqual(
      expected,
    );
  });
});
