import type { SanityDocument } from "sanity";
import { describe, expect, it } from "vitest";
import {
  collectReferenceIds,
  splitDrafts,
} from "@/plugins/publishAll/draftChanges";

const draft = (id: string, refs: string[] = []): SanityDocument => ({
  _id: `drafts.${id}`,
  _type: "page",
  _rev: "1",
  _createdAt: "2026-01-01T00:00:00Z",
  _updatedAt: "2026-01-01T00:00:00Z",
  links: refs.map((_ref) => ({ _type: "reference", _ref })),
});

/** Passes drafts without errors whose references are all being published. */
const passUnless =
  (invalidId?: string) =>
  (document: SanityDocument, publishingIds: ReadonlySet<string>) =>
    Promise.resolve(
      document._id !== `drafts.${invalidId}` &&
        collectReferenceIds(document).every((id) => publishingIds.has(id)),
    );

describe("collectReferenceIds", () => {
  it("finds references at any depth", () => {
    const document = {
      image: { asset: { _ref: "image-1" } },
      sections: [{ button: { link: { page: { _ref: "page-1" } } } }, null],
    };

    expect(collectReferenceIds(document)).toStrictEqual(["image-1", "page-1"]);
  });
});

describe("splitDrafts", () => {
  it("accepts drafts that refer to each other", async () => {
    const drafts = [draft("a", ["b"]), draft("b", ["a"])];

    const result = await splitDrafts(drafts, passUnless());

    expect(result).toStrictEqual({ ready: drafts, blocked: [] });
  });

  it("blocks drafts that depend on an invalid one, however indirectly", async () => {
    const menu = draft("menu", ["page"]);
    const page = draft("page", ["post"]);
    const post = draft("post");
    const unrelated = draft("unrelated");

    const result = await splitDrafts(
      [menu, page, post, unrelated],
      passUnless("post"),
    );

    expect(result).toStrictEqual({
      ready: [unrelated],
      blocked: [post, page, menu],
    });
  });
});
