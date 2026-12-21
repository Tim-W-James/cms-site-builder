import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "@/lib/metadata";
import type { Settings } from "@/lib/sanity/queries";

const settings: Settings = {
  title: "Jane Smith",
  description: "Photographer in Sydney.",
  footerText: null,
  email: null,
  emailPlacement: null,
  phone: null,
  phonePlacement: null,
  address: null,
  addressPlacement: null,
  openingHours: null,
  footerLinks: null,
  shareImage: null,
  language: null,
  socialLinks: null,
  ownerType: null,
  ownerName: null,
  googleSiteVerification: null,
  isFooterHidden: null,
  isFooterSticky: null,
};

const seo = { title: null, description: null, image: null, noIndex: null };

describe("buildPageMetadata", () => {
  it.each([
    ["the home page", { settings }, "Jane Smith"],
    [
      "the home page with a search title",
      { settings, seo: { ...seo, title: "Wedding photos" } },
      "Wedding photos",
    ],
    [
      "a page",
      { settings, pageTitle: "About", path: "about" },
      "About | Jane Smith",
    ],
    [
      "a page with a search title",
      {
        settings,
        seo: { ...seo, title: "About Jane" },
        pageTitle: "About",
        path: "about",
      },
      "About Jane | Jane Smith",
    ],
  ])("titles %s", (_, input, expected) => {
    expect(buildPageMetadata(input).title).toBe(expected);
  });

  it("falls back to the website description", () => {
    const metadata = buildPageMetadata({ settings, seo, path: "about" });

    expect(metadata.description).toBe("Photographer in Sydney.");
  });

  it("asks search engines not to index hidden pages", () => {
    const metadata = buildPageMetadata({
      settings,
      seo: { ...seo, noIndex: true },
      path: "about",
    });

    expect(metadata.robots).toStrictEqual({ index: false });
  });
});
