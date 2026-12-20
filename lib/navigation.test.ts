import { describe, expect, it } from "vitest";
import {
  type NavEntry,
  toNavEntries,
  toTabs,
  toTopLinks,
} from "@/lib/navigation";

const pageLink = (path: string | null) => ({
  type: "page" as const,
  page: { _type: "page" as const, title: null, path },
  section: null,
  url: null,
  email: null,
  phone: null,
  fileName: null,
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
          icon: "user",
          isButton: true,
          link: pageLink("about"),
        },
        {
          _key: "b",
          _type: "navGroup",
          label: "Work",
          icon: null,
          links: [
            {
              _key: "c",
              label: "Weddings",
              icon: null,
              link: pageLink("weddings"),
            },
          ],
        },
      ],
    });

    expect(entries).toStrictEqual([
      {
        kind: "link",
        isButton: true,
        key: "a",
        label: "About",
        icon: "user",
        to: { kind: "internal", href: "/about" },
      },
      {
        kind: "group",
        key: "b",
        label: "Work",
        icon: null,
        links: [
          {
            key: "c",
            label: "Weddings",
            icon: null,
            to: { kind: "internal", href: "/weddings" },
          },
        ],
      },
    ]);
  });

  it("drops incomplete links and dropdowns left empty", () => {
    const entries = toNavEntries({
      items: [
        {
          _key: "a",
          _type: "navLink",
          label: "Draft",
          icon: null,
          isButton: null,
          link: pageLink(null),
        },
        {
          _key: "b",
          _type: "navGroup",
          label: "Work",
          icon: null,
          links: [
            { _key: "c", label: "Draft", icon: null, link: pageLink(null) },
          ],
        },
      ],
    });

    expect(entries).toStrictEqual([]);
  });

  it("returns no entries before the menu is created", () => {
    expect(toNavEntries({ items: null })).toStrictEqual([]);
  });
});

describe("toTopLinks", () => {
  const topLinks = [
    { _key: "a", label: "Log in", icon: null, link: pageLink("login") },
  ];
  const contactDetails = { email: "hi@example.com" };
  const loginLink = {
    key: "a",
    label: "Log in",
    icon: null,
    to: { kind: "internal", href: "/login" },
  };

  it("leaves out contact details unless they're included", () => {
    const links = toTopLinks(
      { topLinks, hasContactLinks: null },
      contactDetails,
    );

    expect(links).toStrictEqual([loginLink]);
  });

  it("adds contact details after the links", () => {
    const links = toTopLinks(
      { topLinks, hasContactLinks: true },
      contactDetails,
    );

    expect(links).toStrictEqual([
      loginLink,
      {
        key: "email",
        label: "hi@example.com",
        icon: "envelope",
        to: {
          kind: "external",
          href: "mailto:hi@example.com",
          openInNewTab: false,
        },
      },
    ]);
  });
});

describe("toTabs", () => {
  const link = (key: string): NavEntry => ({
    kind: "link",
    isButton: false,
    key,
    label: key,
    icon: null,
    to: { kind: "internal", href: `/${key}` },
  });
  const group = (key: string): NavEntry => ({
    kind: "group",
    key,
    label: key,
    icon: null,
    links: [],
  });

  it.each([
    {
      name: "shows up to five links as tabs",
      entries: ["a", "b", "c", "d", "e"].map(link),
      tabs: ["a", "b", "c", "d", "e"],
      overflow: [],
    },
    {
      name: "keeps the fifth place for the rest",
      entries: ["a", "b", "c", "d", "e", "f"].map(link),
      tabs: ["a", "b", "c", "d"],
      overflow: ["e", "f"],
    },
    {
      name: "moves dropdowns out of the tabs, in menu order",
      entries: [link("a"), group("b"), link("c")],
      tabs: ["a", "c"],
      overflow: ["b"],
    },
  ])("$name", ({ entries, tabs, overflow }) => {
    const result = toTabs(entries);

    expect(result.tabs.map(({ key }) => key)).toStrictEqual(tabs);
    expect(result.overflow.map(({ key }) => key)).toStrictEqual(overflow);
  });
});
