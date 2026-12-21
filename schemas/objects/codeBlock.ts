import { CodeBlockIcon } from "@sanity/icons/CodeBlock";
import { defineArrayMember, defineField } from "sanity";
import { codeLanguages } from "@/lib/codeLanguages";
import CodeInput from "@/schemas/fields/CodeInput";

const languageTitles: ReadonlyMap<unknown, string> = new Map(
  codeLanguages.map(({ title, value }) => [value, title]),
);

/** Several lines of code within rich text. */
export const codeBlock = defineArrayMember({
  name: "codeBlock",
  title: "Code",
  type: "object",
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: "code",
      title: "Code",
      description: "Shown exactly as entered, including spaces.",
      type: "text",
      components: { input: CodeInput },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "language",
      title: "Language",
      description: "Colours the code to make it easier to read.",
      type: "string",
      options: { list: [...codeLanguages] },
      initialValue: "plain",
    }),
    defineField({
      name: "hasCopyButton",
      title: "Show a copy button",
      description: "Lets visitors copy all of the code at once.",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { code: "code", language: "language" },
    prepare: ({ code, language }) => ({
      title: code || "Empty code",
      subtitle: languageTitles.get(language) ?? "Code",
    }),
  },
});
