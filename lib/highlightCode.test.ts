import { describe, expect, it } from "vitest";
import { codeLanguages } from "@/lib/codeLanguages";
import { highlightCode } from "@/lib/highlightCode";

const code = `const Greeting = () => <p title="a < b">Hi {\`there \${name}\`}</p>;
# 1 --- "quoted" : { "key": [true] }
`;

const readText = (tokens: ReturnType<typeof highlightCode>) =>
  tokens.map(({ text }) => text).join("");

describe("highlightCode", () => {
  it.each(codeLanguages)("keeps all of the code in $title", ({ value }) => {
    const tokens = highlightCode(code, value);

    expect(readText(tokens)).toBe(code);
    expect(new Set(tokens.map(({ start }) => start)).size).toBe(tokens.length);
  });

  it("names the parts of the code", () => {
    expect(highlightCode("const a = 1", "typescript")).toEqual(
      expect.arrayContaining([
        { start: 0, text: "const", types: ["keyword"] },
        { start: 10, text: "1", types: ["number"] },
      ]),
    );
  });

  it.each([
    "plain",
    null,
    undefined,
  ] as const)("leaves code as it is when the language is %j", (language) => {
    expect(highlightCode("const a = 1", language)).toEqual([
      { start: 0, text: "const a = 1", types: [] },
    ]);
  });
});
