import { describe, expect, it } from "vitest";
import {
  assignHeadingIds,
  assignSectionHeadingIds,
  readLinkNames,
} from "@/lib/headingIds";

const heading = (_key: string, ...texts: string[]) => ({
  _type: "block",
  _key,
  style: "h2",
  children: texts.map((text) => ({ _type: "span", text })),
});

describe("assignHeadingIds", () => {
  it("names headings after their text, ignoring other content", () => {
    const ids = assignHeadingIds([
      heading("a", "What I ", "carry"),
      { ...heading("b", "A paragraph"), style: "normal" },
      { _type: "imageBlock", _key: "c" },
      heading("d", " "),
    ]);

    expect([...ids]).toEqual([["a", "what-i-carry"]]);
  });

  it("numbers repeated headings and ones whose name is taken", () => {
    const ids = assignHeadingIds(
      [heading("a", "Colour"), heading("b", "Colour"), heading("c", "Prices")],
      ["prices"],
    );

    expect([...ids.values()]).toEqual(["colour", "colour-2", "prices-2"]);
  });

  it("avoids ids the page layout uses", () => {
    const ids = assignHeadingIds([heading("a", "Main content")]);

    expect(ids.get("a")).toBe("main-content-2");
  });

  it("uses the key for headings without Latin letters or numbers", () => {
    expect(assignHeadingIds([heading("a1", "こんにちは")]).get("a1")).toBe(
      "heading-a1",
    );
  });

  it.each([undefined, null, "text"])("is empty for %j", (content) => {
    expect(assignHeadingIds(content).size).toBe(0);
  });
});

describe("assignSectionHeadingIds", () => {
  it("keeps names unique across sections and their link names", () => {
    const ids = assignSectionHeadingIds(
      [
        { _key: "one", content: [heading("a", "Prices"), heading("b", "FAQ")] },
        { _key: "two", content: [heading("a", "FAQ")] },
        { _key: "three", anchor: "prices" },
      ],
      ["faq"],
    );

    expect([...(ids.get("one")?.values() ?? [])]).toEqual([
      "prices-2",
      "faq-2",
    ]);
    expect(ids.get("two")?.get("a")).toBe("faq-3");
  });
});

describe("readLinkNames", () => {
  it("lists link names and visible headings", () => {
    expect(
      readLinkNames({
        content: [heading("a", "Intro")],
        sections: [
          { _key: "one", anchor: "pricing" },
          { _key: "two", content: [heading("a", "Intro")] },
          { _key: "three", isHidden: true, content: [heading("a", "Secret")] },
        ],
      }),
    ).toEqual(["pricing", "intro", "intro-2"]);
  });
});
