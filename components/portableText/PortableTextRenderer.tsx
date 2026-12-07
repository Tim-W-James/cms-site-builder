import type { InferComponents } from "next-sanity";
import type { PageBody } from "@/lib/sanity/queries";

import FileComponent from "./FileComponent";
import FileLink from "./FileLink";
import ImageComponent from "./ImageComponent";
import UrlLink from "./UrlLink";

/** Type-checked against the custom block and annotation types in the page schema. */
const PortableTextRenderer = {
  types: {
    embeddedImage: ImageComponent,
    embeddedFile: FileComponent,
  },
  block: {
    blockquote: ({ children }) => (
      <blockquote className="blockquote">{children}</blockquote>
    ),
  },
  marks: {
    em: ({ children }) => <em>{children}</em>,
    strong: ({ children }) => <strong>{children}</strong>,
    u: ({ children }) => <u>{children}</u>,
    code: ({ children }) => <code>{children}</code>,
    urlLink: UrlLink,
    fileLink: FileLink,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },

  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
} satisfies InferComponents<PageBody>;
export default PortableTextRenderer;
