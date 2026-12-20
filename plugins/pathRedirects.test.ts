import { describe, expect, it } from "vitest";
import { findPathChange, redirectMutations } from "@/plugins/pathRedirects";

const withPath = (current: string) => ({ path: { current } });

describe("findPathChange", () => {
  it("finds a published page's new address", () => {
    expect(
      findPathChange("page-1", withPath("old"), withPath("new")),
    ).toStrictEqual({ pageId: "page-1", from: "old", to: "new" });
  });

  it.each([
    { name: "the page is new", published: undefined, draft: withPath("new") },
    {
      name: "the address is the same",
      published: withPath("same"),
      draft: withPath("same"),
    },
  ])("finds nothing when $name", ({ published, draft }) => {
    expect(findPathChange("page-1", published, draft)).toBeUndefined();
  });
});

describe("redirectMutations", () => {
  it("redirects the old address and frees the new one", () => {
    const mutations = redirectMutations([
      { pageId: "page-1", from: "old", to: "new" },
    ]);

    expect(mutations).toStrictEqual([
      {
        createOrReplace: {
          _id: "redirect-old",
          _type: "redirect",
          from: "old",
          to: {
            _type: "link",
            type: "page",
            page: { _type: "reference", _ref: "page-1" },
          },
          isPermanent: true,
        },
      },
      { delete: { id: "redirect-new" } },
    ]);
  });

  it("creates no redirects when two pages swap addresses", () => {
    const mutations = redirectMutations([
      { pageId: "page-1", from: "a", to: "b" },
      { pageId: "page-2", from: "b", to: "a" },
    ]);

    expect(mutations).toStrictEqual([
      { delete: { id: "redirect-b" } },
      { delete: { id: "redirect-a" } },
    ]);
  });
});
