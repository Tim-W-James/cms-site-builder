import bash from "refractor/bash";
import { refractor } from "refractor/core";
import css from "refractor/css";
import json from "refractor/json";
import markdown from "refractor/markdown";
import markup from "refractor/markup";
import python from "refractor/python";
import sql from "refractor/sql";
import tsx from "refractor/tsx";
import yaml from "refractor/yaml";
import type { CodeLanguage } from "@/lib/codeLanguages";

for (const syntax of [
  bash,
  css,
  json,
  markdown,
  markup,
  python,
  sql,
  tsx,
  yaml,
]) {
  refractor.register(syntax);
}

/** The highlighter's name for each language. JSX is allowed in both kinds of script. */
const grammarNames = {
  bash: "bash",
  css: "css",
  html: "markup",
  javascript: "jsx",
  json: "json",
  markdown: "markdown",
  python: "python",
  sql: "sql",
  typescript: "tsx",
  yaml: "yaml",
} as const satisfies Record<Exclude<CodeLanguage, "plain">, string>;

export type CodeToken = {
  /** Where the token begins in the code, which is unique to it. */
  start: number;
  text: string;
  /** What the token is, e.g. "keyword"; empty for text with no meaning of its own. */
  types: string[];
};

type HighlightedNode = ReturnType<
  typeof refractor.highlight
>["children"][number];

const toTokens = (
  nodes: HighlightedNode[],
  start = 0,
  types: string[] = [],
): CodeToken[] => {
  const tokens: CodeToken[] = [];
  let position = start;
  for (const node of nodes) {
    if (node.type === "text") {
      tokens.push({ start: position, text: node.value, types });
      position += node.value.length;
    } else if (node.type === "element") {
      const { className } = node.properties;
      const nested = toTokens(
        node.children,
        position,
        Array.isArray(className)
          ? className.map(String).filter((name) => name !== "token")
          : types,
      );
      tokens.push(...nested);
      position += nested.reduce((length, { text }) => length + text.length, 0);
    }
  }
  return tokens;
};

/**
 * Splits code into tokens to colour. Joining their text gives the code back.
 * Only call this on the server, as the grammars are large.
 */
export const highlightCode = (
  code: string,
  language: CodeLanguage | null | undefined,
): CodeToken[] =>
  language && language !== "plain"
    ? toTokens(refractor.highlight(code, grammarNames[language]).children)
    : [{ start: 0, text: code, types: [] }];
