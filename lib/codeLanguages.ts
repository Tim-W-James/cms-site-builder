/** Languages a code block can be in, as plain data safe for the Studio bundle. */
export const codeLanguages = [
  { title: "Plain text", value: "plain" },
  { title: "CSS", value: "css" },
  { title: "HTML", value: "html" },
  { title: "JavaScript", value: "javascript" },
  { title: "JSON", value: "json" },
  { title: "Markdown", value: "markdown" },
  { title: "Python", value: "python" },
  { title: "SQL", value: "sql" },
  { title: "Terminal", value: "bash" },
  { title: "TypeScript", value: "typescript" },
  { title: "YAML", value: "yaml" },
] as const;

export type CodeLanguage = (typeof codeLanguages)[number]["value"];
