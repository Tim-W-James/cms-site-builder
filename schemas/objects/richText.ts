import { CommentIcon } from "@sanity/icons/Comment";
import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { ImageIcon } from "@sanity/icons/Image";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { defineArrayMember, defineField, defineType } from "sanity";
import { galleryFields, videoFields } from "@/schemas/fields/mediaFields";
import { codeBlock } from "@/schemas/objects/codeBlock";
import { inlineIcon } from "@/schemas/objects/inlineIcon";

/** Rich text with headings, links, code and media, used for text sections, posts and projects. */
export default defineType({
  name: "richText",
  title: "Rich text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      // The page title is the only top-level heading, so H1 isn't offered
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Subheading", value: "h3" },
        { title: "Small heading", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
          { title: "Strikethrough", value: "strike-through" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          defineArrayMember({ name: "link", type: "link" }),
          defineArrayMember({
            name: "tooltip",
            title: "Tooltip",
            type: "object",
            icon: CommentIcon,
            fields: [
              defineField({
                name: "text",
                title: "Tooltip",
                description:
                  "A short explanation, shown when visitors point at or tap the text. The text has a dotted line under it.",
                type: "string",
                validation: (rule) => rule.required(),
              }),
            ],
          }),
        ],
      },
      of: [inlineIcon],
    }),
    defineArrayMember({
      name: "imageBlock",
      title: "Image",
      type: "object",
      icon: ImageIcon,
      fields: [
        defineField({
          name: "image",
          title: "Image",
          type: "image",
          options: { hotspot: true },
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "alt",
          title: "Image description",
          description:
            'Describe what the image shows, e.g. "Jane presenting at a conference". Read aloud to visitors using screen readers and used by search engines.',
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          title: "Caption",
          description: "Optional text shown under the image.",
          type: "string",
        }),
        defineField({
          name: "size",
          title: "Size",
          description:
            "How wide the image appears on large screens. Phones always show images full width.",
          type: "string",
          options: {
            list: [
              { title: "Small", value: "small" },
              { title: "Medium", value: "medium" },
              { title: "Large", value: "large" },
              { title: "Full width", value: "full" },
            ],
            layout: "radio",
            direction: "horizontal",
          },
          initialValue: "large",
        }),
        defineField({
          name: "alignment",
          title: "Position",
          description:
            "Text beside the image works best with Small or Medium images.",
          type: "string",
          options: {
            list: [
              { title: "Left", value: "left" },
              { title: "Centre", value: "center" },
              { title: "Left, with text beside it", value: "wrapLeft" },
            ],
            layout: "radio",
          },
          initialValue: "left",
        }),
      ],
      preview: {
        select: { title: "alt", subtitle: "caption", media: "image" },
      },
    }),
    defineArrayMember({
      name: "galleryBlock",
      title: "Gallery",
      type: "object",
      icon: ImagesIcon,
      fields: galleryFields(),
      preview: {
        select: { images: "images", media: "images.0" },
        prepare: ({ images, media }) => ({
          title: "Gallery",
          subtitle: `${Array.isArray(images) ? images.length : 0} images`,
          media,
        }),
      },
    }),
    defineArrayMember({
      name: "videoBlock",
      title: "Video",
      type: "object",
      icon: PlayIcon,
      fields: videoFields(),
      preview: { select: { title: "title", subtitle: "url" } },
    }),
    defineArrayMember({
      name: "fileBlock",
      title: "File",
      type: "object",
      icon: DocumentPdfIcon,
      fields: [
        defineField({
          name: "file",
          title: "File",
          type: "file",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "title",
          title: "File name",
          description:
            'Shown to visitors and used as the downloaded file\'s name, e.g. "Jane Smith CV".',
          type: "string",
        }),
        defineField({
          name: "showPreview",
          title: "Show PDF on the page",
          description:
            "For PDFs, display the document on the page instead of only a download link.",
          type: "boolean",
          initialValue: true,
        }),
      ],
      preview: {
        select: { title: "title", subtitle: "file.asset.originalFilename" },
      },
    }),
    codeBlock,
  ],
});
