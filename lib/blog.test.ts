import { describe, expect, it } from "vitest";
import {
  countPages,
  filterByTag,
  listTags,
  parsePageNumber,
  postsOnPage,
} from "@/lib/blog";

const posts = [
  { id: "new", tags: ["Weddings", "Black & White"] },
  { id: "middle", tags: null },
  { id: "old", tags: ["weddings", "写真"] },
];

describe("listTags", () => {
  it("merges spellings, keeps the newest and skips tags without an address", () => {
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
  ])("finds posts tagged %s", (slug, expected) => {
    expect(filterByTag(posts, slug).map(({ id }) => id)).toStrictEqual(
      expected,
    );
  });
});

describe("pagination", () => {
  const numbered = Array.from({ length: 25 }, (_, index) => index + 1);

  it.each([
    [0, 1],
    [12, 1],
    [13, 2],
    [25, 3],
  ])("splits %i posts into %i pages", (length, expected) => {
    expect(countPages(numbered.slice(0, length))).toBe(expected);
  });

  it.each([
    [1, 1, 12],
    [2, 13, 24],
    [3, 25, 25],
  ])("page %i runs from post %i to %i", (page, first, last) => {
    const items = postsOnPage(numbered, page);

    expect([items[0], items.at(-1)]).toStrictEqual([first, last]);
  });
});

describe("parsePageNumber", () => {
  it.each([
    ["2", 2],
    ["10", 10],
    ["0", null],
    ["02", null],
    ["-1", null],
    ["1.5", null],
    ["__placeholder", null],
  ])("reads %j as %j", (value, expected) => {
    expect(parsePageNumber(value)).toBe(expected);
  });
});
