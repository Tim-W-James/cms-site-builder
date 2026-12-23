import { describe, expect, it } from "vitest";
import { findPlaceholders } from "@/plugins/placeholders";
import { starterDocuments } from "@/seed/starter";
import { starterPlaceholders } from "@/seed/starterPlaceholders";

const { homeCallToAction, email, announcement } = starterPlaceholders;

describe("findPlaceholders", () => {
  it("gives the path to edit each one", () => {
    const document = {
      email,
      sections: [
        { _key: "a", heading: "Our own heading" },
        {
          _key: "b",
          text: [{ children: [{ _key: "c", text: homeCallToAction }] }],
        },
      ],
    };

    expect(findPlaceholders(document)).toStrictEqual([
      { text: email, path: "email" },
      {
        text: homeCallToAction,
        path: 'sections[_key=="b"].text[0].children[_key=="c"].text',
      },
    ]);
  });

  it("skips content visitors can't see", () => {
    const hiddenSection = {
      sections: [{ isHidden: true, heading: homeCallToAction }],
    };
    const disabledAnnouncement = { isEnabled: false, message: announcement };

    expect(
      findPlaceholders([hiddenSection, disabledAnnouncement]),
    ).toStrictEqual([]);
  });

  it("finds every placeholder in the starter once it's all shown", () => {
    const shown = starterDocuments.map((document) =>
      document._type === "announcement"
        ? { ...document, isEnabled: true }
        : document,
    );

    const found = new Set(findPlaceholders(shown).map(({ text }) => text));

    expect(found).toStrictEqual(new Set(Object.values(starterPlaceholders)));
  });
});
