import { TextIcon } from "@sanity/icons/Text";
import { defineField, defineType } from "sanity";
import { sharedFields } from "@/sections/fields";

type PreviewBlock = { _type?: string; children?: { text?: string }[] };

/** The first paragraph's text, for list previews. */
const firstText = (content: PreviewBlock[] | undefined) =>
  content
    ?.find((block) => block._type === "block")
    ?.children?.map(({ text }) => text ?? "")
    .join("");

export default defineType({
  name: "richTextSection",
  title: "Text",
  description:
    "Paragraphs, headings, links, images, galleries, videos and files.",
  type: "object",
  icon: TextIcon,
  fields: [
    defineField({
      name: "content",
      title: "Content",
      type: "richText",
    }),
    ...sharedFields({ width: "narrow" }),
  ],
  preview: {
    select: { content: "content" },
    prepare: ({ content }: { content?: PreviewBlock[] }) => ({
      title: firstText(content) || "Empty text",
      subtitle: "Text",
    }),
  },
});
