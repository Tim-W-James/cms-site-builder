import { defineArrayMember, defineType } from "sanity";

/** Short formatted text: paragraphs, lists, bold, italic and links. */
export default defineType({
  name: "simpleText",
  title: "Text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [{ title: "Normal", value: "normal" }],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [defineArrayMember({ name: "link", type: "link" })],
      },
    }),
  ],
});
