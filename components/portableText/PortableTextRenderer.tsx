import type { InferComponents } from "next-sanity";
import type { RichTextValue } from "@/lib/sanity/queries";

import CodeBlock from "./CodeBlock";
import FileBlock from "./FileBlock";
import GalleryBlock from "./GalleryBlock";
import ImageBlock from "./ImageBlock";
import InlineIcon from "./InlineIcon";
import LinkMark from "./LinkMark";
import TooltipMark from "./TooltipMark";
import VideoBlock from "./VideoBlock";

/** Type-checked against the custom block, inline and annotation types in the rich text schema. */
const PortableTextRenderer = {
  types: {
    imageBlock: ImageBlock,
    galleryBlock: GalleryBlock,
    videoBlock: VideoBlock,
    fileBlock: FileBlock,
    codeBlock: CodeBlock,
    inlineIcon: InlineIcon,
  },
  marks: {
    underline: ({ children }) => <u>{children}</u>,
    "strike-through": ({ children }) => <s>{children}</s>,
    link: LinkMark,
    tooltip: TooltipMark,
  },
} satisfies InferComponents<RichTextValue>;
export default PortableTextRenderer;
