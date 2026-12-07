import { describe, expect, it } from "vitest";
import { toNavEntries } from "@/lib/navigation";

const pageLink = (path: string | null) => ({
  type: "page" as const,
  page: { _type: "page" as const, title: null, path },
  url: null,
  email: null,
  phone: null,
  file: null,
  openInNewTab: null,
});

describe("toNavEntries", () => {
  it("resolves links and dropdowns", () => {
    const entries = toNavEntries({
      items: [
        {
          _key: "a",
          _type: "navLink",
          label: "About",
          link: pageLink("about"),
        },
        {
          _key: "b",
          _type: "navGroup",
          label: "Work",
          links: [{ _key: "c", label: "Weddings", link: pageLink("weddings") }],
        },
      ],
    });

    expect(entries).toStrictEqual([
      {
        kind: "link",
        key: "a",
        label: "About",
        to: { kind: "internal", href: "/about" },
      },
      {
        kind: "group",
        key: "b",
        label: "Work",
        links: [
          {
            key: "c",
            label: "Weddings",
            to: { kind: "internal", href: "/weddings" },
          },
        ],
      },
    ]);
  });

  it("drops incomplete links and dropdowns left empty", () => {
    const entries = toNavEntries({
      items: [
        { _key: "a", _type: "navLink", label: "Draft", link: pageLink(null) },
        {
          _key: "b",
          _type: "navGroup",
          label: "Work",
          links: [{ _key: "c", label: "Draft", link: pageLink(null) }],
        },
      ],
    });

    expect(entries).toStrictEqual([]);
  });

  it("returns no entries before the menu is created", () => {
    expect(toNavEntries({ items: null })).toStrictEqual([]);
  });
});
