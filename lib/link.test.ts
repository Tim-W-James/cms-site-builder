import { describe, expect, it } from "vitest";
import { type LinkValue, resolveLink } from "@/lib/link";

describe("resolveLink", () => {
  it.each<[string, LinkValue, ReturnType<typeof resolveLink>]>([
    [
      "the home page",
      { type: "page", page: { _type: "home" } },
      { kind: "internal", href: "/" },
    ],
    [
      "a page",
      { type: "page", page: { _type: "page", path: "about-us" } },
      { kind: "internal", href: "/about-us" },
    ],
    [
      "a section of a page",
      {
        type: "page",
        page: { _type: "page", path: "about-us" },
        section: "team",
      },
      { kind: "internal", href: "/about-us#team" },
    ],
    [
      "a section of the home page",
      { type: "page", page: { _type: "home" }, section: "pricing" },
      { kind: "internal", href: "/#pricing" },
    ],
    [
      "a blog post",
      { type: "page", page: { _type: "post", path: "hello" } },
      { kind: "internal", href: "/blog/hello" },
    ],
    [
      "a project",
      { type: "page", page: { _type: "project", path: "rebrand" } },
      { kind: "internal", href: "/projects/rebrand" },
    ],
    [
      "the blog's main page",
      { type: "blog" },
      { kind: "internal", href: "/blog" },
    ],
    [
      "another website in a new tab",
      { type: "url", url: "https://example.com", openInNewTab: true },
      { kind: "external", href: "https://example.com", openInNewTab: true },
    ],
    [
      "an email address",
      { type: "email", email: "hello@example.com" },
      {
        kind: "external",
        href: "mailto:hello@example.com",
        openInNewTab: false,
      },
    ],
    [
      "a phone number, without separators",
      { type: "phone", phone: "+61 (2) 1234-5678" },
      { kind: "external", href: "tel:+61212345678", openInNewTab: false },
    ],
    [
      "a file",
      { type: "file", fileName: "cv" },
      {
        kind: "external",
        href: "/files/cv",
        openInNewTab: false,
      },
    ],
  ])("resolves %s", (_, link, expected) => {
    expect(resolveLink(link)).toStrictEqual(expected);
  });

  it.each<[string, LinkValue | null]>([
    ["a missing link", null],
    ["a page without a path", { type: "page", page: { _type: "page" } }],
    ["a deleted page", { type: "page", page: null }],
    ["a URL link without a URL", { type: "url" }],
    ["a file that isn't published", { type: "file", fileName: null }],
    ["an unknown type", { type: "fax" }],
  ])("returns null for %s", (_, link) => {
    expect(resolveLink(link)).toBeNull();
  });
});
