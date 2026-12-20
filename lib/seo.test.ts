import { describe, expect, it } from "vitest";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  homeJsonLd,
  serialiseJsonLd,
} from "@/lib/jsonLd";
import {
  documentTitle,
  extractVerificationToken,
  truncateSnippet,
} from "@/lib/seo";

describe("documentTitle", () => {
  it.each([
    [{ isHome: true }, "Jane Smith"],
    [{ isHome: true, seoTitle: "Wedding photos" }, "Wedding photos"],
    [{ isHome: false, pageTitle: "About" }, "About | Jane Smith"],
    [
      { isHome: false, pageTitle: "About", seoTitle: "About Jane" },
      "About Jane | Jane Smith",
    ],
  ])("for %j is %j", (input, expected) => {
    expect(documentTitle({ siteTitle: "Jane Smith", ...input })).toBe(expected);
  });
});

describe("truncateSnippet", () => {
  it("leaves short text alone", () => {
    expect(truncateSnippet("Short title", 60)).toBe("Short title");
  });

  it("cuts long text at a word boundary", () => {
    expect(truncateSnippet("The quick brown fox jumps", 18)).toBe(
      "The quick brown …",
    );
  });

  it("cuts a single long word at the limit", () => {
    expect(truncateSnippet("abcdefghij", 5)).toBe("abcde …");
  });
});

describe("extractVerificationToken", () => {
  it.each([
    [
      '<meta name="google-site-verification" content="abc123XYZ" />',
      "abc123XYZ",
    ],
    ["  abc123XYZ  ", "abc123XYZ"],
    ["", undefined],
    [null, undefined],
  ])("extracts the code from %j", (pasted, expected) => {
    expect(extractVerificationToken(pasted)).toBe(expected);
  });
});

describe("homeJsonLd", () => {
  it("describes the website and a person with their profiles", () => {
    const data = homeJsonLd({
      siteUrl: "https://janesmith.com",
      siteName: "Jane Smith Photography",
      description: "Photographer in Sydney.",
      owner: {
        type: "person",
        name: "Jane Smith",
        email: "jane@janesmith.com",
        phone: null,
        profileUrls: ["https://www.linkedin.com/in/janesmith"],
      },
    });

    expect(data).toStrictEqual({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://janesmith.com/#website",
          url: "https://janesmith.com/",
          name: "Jane Smith Photography",
          description: "Photographer in Sydney.",
          publisher: { "@id": "https://janesmith.com/#owner" },
        },
        {
          "@type": "Person",
          "@id": "https://janesmith.com/#owner",
          name: "Jane Smith",
          url: "https://janesmith.com/",
          email: "jane@janesmith.com",
          sameAs: ["https://www.linkedin.com/in/janesmith"],
        },
      ],
    });
  });

  it("gives an organisation a logo", () => {
    const data = homeJsonLd({
      siteUrl: "https://acme.com",
      siteName: "Acme",
      owner: {
        type: "organization",
        name: "Acme",
        logoUrl: "https://cdn.sanity.io/logo.png",
        profileUrls: [],
      },
    });

    expect(data["@graph"][1]).toStrictEqual({
      "@type": "Organization",
      "@id": "https://acme.com/#owner",
      name: "Acme",
      url: "https://acme.com/",
      logo: "https://cdn.sanity.io/logo.png",
    });
  });
});

describe("homeJsonLd for a local business", () => {
  const owner = {
    name: "Acme Cafe",
    address: { street: "12 High Street", city: "Newtown", country: null },
    openingHours: [
      { _key: "a", days: ["Saturday"], opens: "09:00", closes: "12:00" },
      { _key: "b", days: ["Sunday"], opens: "09:00", closes: null },
    ],
    profileUrls: [],
  };

  it("includes the address and finished opening hours", () => {
    const data = homeJsonLd({
      siteUrl: "https://acme.com",
      siteName: "Acme Cafe",
      owner: { ...owner, type: "localBusiness" },
    });

    expect(data["@graph"][1]).toStrictEqual({
      "@type": "LocalBusiness",
      "@id": "https://acme.com/#owner",
      name: "Acme Cafe",
      url: "https://acme.com/",
      address: {
        "@type": "PostalAddress",
        streetAddress: "12 High Street",
        addressLocality: "Newtown",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "09:00",
          closes: "12:00",
        },
      ],
    });
  });

  it("leaves opening hours out for other organisations", () => {
    const data = homeJsonLd({
      siteUrl: "https://acme.com",
      siteName: "Acme Cafe",
      owner: { ...owner, type: "organization" },
    });

    expect(data["@graph"][1]).not.toHaveProperty("openingHoursSpecification");
  });
});

describe("breadcrumbJsonLd", () => {
  it("lists the home page then each crumb", () => {
    expect(
      breadcrumbJsonLd({
        siteUrl: "https://acme.com",
        siteName: "Acme",
        crumbs: [{ name: "About", path: "about" }],
      }).itemListElement,
    ).toStrictEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Acme",
        item: "https://acme.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: "https://acme.com/about",
      },
    ]);
  });
});

describe("blogPostingJsonLd", () => {
  it("describes a post and credits the site owner", () => {
    expect(
      blogPostingJsonLd({
        siteUrl: "https://acme.com",
        path: "blog/hello",
        title: "Hello",
        publishedAt: "2026-03-01",
        description: null,
      }),
    ).toStrictEqual({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Hello",
      url: "https://acme.com/blog/hello",
      datePublished: "2026-03-01",
      author: { "@id": "https://acme.com/#owner" },
    });
  });
});

describe("serialiseJsonLd", () => {
  it("escapes characters that could close the script element", () => {
    expect(serialiseJsonLd({ name: "</script><script>" })).toBe(
      '{"name":"\\u003c/script>\\u003cscript>"}',
    );
  });
});
