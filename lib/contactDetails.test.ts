import { describe, expect, it } from "vitest";
import { formatAddress } from "@/lib/address";
import { toContactLinks, toPlacedContactLinks } from "@/lib/contactLinks";
import { formatOpeningHours } from "@/lib/openingHours";

describe("formatAddress", () => {
  it.each([
    [
      {
        street: "12 High Street",
        city: "Newtown",
        state: "NSW",
        postcode: "2042",
        country: "Australia",
      },
      "12 High Street, Newtown NSW 2042, Australia",
    ],
    [{ street: null, city: "Newtown" }, "Newtown"],
    [{}, undefined],
    [null, undefined],
  ])("formats %j as %j", (address, expected) => {
    expect(formatAddress(address)).toBe(expected);
  });
});

describe("toContactLinks", () => {
  it("links the address to a map, after the email and phone", () => {
    const links = toContactLinks({
      email: "hi@example.com",
      address: { street: "1 Smith & Co Lane", city: "Newtown" },
      socialLinks: [
        { _key: "a", platform: "github", url: "https://github.com/jane" },
      ],
    });

    expect(links.map(({ key }) => key)).toStrictEqual([
      "email",
      "address",
      "a",
    ]);
    expect(links[1]).toStrictEqual({
      key: "address",
      label: "1 Smith & Co Lane, Newtown",
      to: {
        kind: "external",
        href: "https://www.google.com/maps/search/?api=1&query=1%20Smith%20%26%20Co%20Lane%2C%20Newtown",
        openInNewTab: true,
      },
    });
  });
});

describe("toContactLinks social profiles", () => {
  it.each([
    [{ platform: "whatsapp", label: null }, "WhatsApp"],
    [{ platform: "website", label: "My podcast" }, "My podcast"],
    [{ platform: "website", label: null }, "Website"],
    // Left over from before the platform was changed
    [{ platform: "github", label: "My podcast" }, "GitHub"],
  ])("names %j as %j", (profile, expected) => {
    const [link] = toContactLinks({
      socialLinks: [{ _key: "a", url: "https://example.com", ...profile }],
    });

    expect(link?.label).toBe(expected);
  });
});

describe("toPlacedContactLinks", () => {
  const profile = (key: string, placement: string | null) => ({
    _key: key,
    platform: "github",
    url: "https://example.com",
    placement,
  });
  const details = {
    email: "hi@example.com",
    emailPlacement: "both",
    phone: "+61 491 570 006",
    phonePlacement: "none",
    address: { city: "Newtown" },
    socialLinks: [profile("a", "top"), profile("b", "footer")],
  };

  it.each([
    // The address has no choice yet, so it stays in the footer
    ["footer", ["email", "address", "b"]],
    ["top", ["email", "a"]],
  ] as const)("keeps the details shown in the %s", (place, expected) => {
    const links = toPlacedContactLinks(details, place);

    expect(links.map(({ key }) => key)).toStrictEqual(expected);
  });
});

describe("formatOpeningHours", () => {
  it.each([
    [
      ["Friday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      "Monday – Friday",
    ],
    [["Sunday", "Saturday"], "Saturday, Sunday"],
    [
      ["Monday", "Wednesday", "Thursday", "Friday", "Sunday"],
      "Monday, Wednesday – Friday, Sunday",
    ],
  ])("shows %j as %j", (days, expected) => {
    const [entry] = formatOpeningHours([
      { _key: "a", days, opens: "09:00", closes: "17:00" },
    ]);

    expect(entry?.days).toBe(expected);
  });

  it.each([
    ["09:00", "17:30", "9 am – 5:30 pm"],
    ["12:00", "00:00", "12 pm – 12 am"],
    ["10:05", "23:59", "10:05 am – 11:59 pm"],
  ])("shows %s to %s as %j", (opens, closes, expected) => {
    const [entry] = formatOpeningHours([
      { _key: "a", days: ["Monday"], opens, closes },
    ]);

    expect(entry?.hours).toBe(expected);
  });

  it("leaves out unfinished entries", () => {
    expect(
      formatOpeningHours([
        { _key: "a", days: [], opens: "09:00", closes: "17:00" },
        { _key: "b", days: ["Monday"], opens: "09:00", closes: null },
        { _key: "c", days: ["Monday"], opens: "9am", closes: "17:00" },
      ]),
    ).toStrictEqual([]);
  });
});
