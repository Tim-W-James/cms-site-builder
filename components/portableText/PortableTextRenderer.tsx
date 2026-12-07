import type { InferComponents } from "next-sanity";
import type { RichTextValue } from "@/lib/sanity/queries";

import FileBlock from "./FileBlock";
import ImageBlock from "./ImageBlock";
import LinkMark from "./LinkMark";

/** Type-checked against the custom block and annotation types in the rich text schema. */
const PortableTextRenderer = {
  types: {
    imageBlock: ImageBlock,
    fileBlock: FileBlock,
  },
  marks: {
    underline: ({ children }) => <u>{children}</u>,
    link: LinkMark,
  },
} satisfies InferComponents<RichTextValue>;
export default PortableTextRenderer;
