import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { ImageIcon } from "@sanity/icons/Image";
import { LinkIcon } from "@sanity/icons/Link";
import { defineField, defineType } from "sanity";
import { isWebUrl } from "@/lib/url";

export default defineType({
  name: "page",
  title: "Page",
  icon: DocumentsIcon,
  type: "object",
  preview: { select: { title: "header" } },
  fields: [
    defineField({
      name: "header",
      title: "Header",
      description: "Appears at the top of the page.",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Body",
      description:
        "Rich text content, including sub headings, links, images, and PDFs.",
      type: "array",
      of: [
        {
          type: "block",
          marks: {
            annotations: [
              {
                name: "urlLink",
                type: "object",
                title: "URL Link",
                description:
                  "Link to a web page, email address (mailto:) or phone number (tel:).",
                icon: LinkIcon,
                fields: [
                  {
                    name: "url",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule
                        .uri({ scheme: ["http", "https", "mailto", "tel"] })
                        .required(),
                  },
                  {
                    name: "hoverText",
                    type: "string",
                    title: "Description Text",
                  },
                  {
                    // biome-ignore lint/security/noSecrets: field name, not a secret
                    name: "shouldUseNewTab",
                    type: "boolean",
                    title: "Open link in new tab.",
                    initialValue: true,
                    hidden: ({ parent }) => !isWebUrl(parent?.url),
                  },
                ],
              },
              {
                name: "fileLink",
                type: "object",
                title: "File Link",
                description: "Link pieces of text to a file.",
                icon: DocumentTextIcon,
                fields: [
                  {
                    name: "file",
                    type: "file",
                    title: "File Attachment",
                    validation: (rule) => rule.required(),
                  },
                  {
                    name: "fileName",
                    type: "string",
                    title: "File Name",
                  },
                ],
              },
            ],
          },
        },
        {
          type: "object",
          name: "embeddedImage",
          title: "Image",
          icon: ImageIcon,
          fields: [
            {
              name: "imageFile",
              type: "image",
              title: "Image File",
              validation: (rule) => rule.required(),
            },
            {
              name: "imageDescription",
              type: "string",
              title: "Description",
              description: "If the image fails to load, this text will appear.",
              validation: (rule) => rule.required(),
            },
            {
              name: "imageWidth",
              type: "number",
              title: "Image Size",
              description:
                "Pixel width of the image, leave empty for auto scaling.",
              validation: (rule) => rule.max(5000).min(10),
            },
            {
              name: "alignment",
              type: "string",
              title: "Alignment",
              options: {
                list: [
                  { title: "Left", value: "left" },
                  { title: "Centre", value: "center" },
                  {
                    title: "Left, with text wrapped around",
                    value: "wrapLeft",
                  },
                ],
                layout: "radio",
              },
              initialValue: "left",
            },
          ],
        },
        {
          type: "object",
          name: "embeddedFile",
          title: "File",
          icon: DocumentPdfIcon,
          fields: [
            {
              name: "file",
              type: "file",
              title: "File Attachment",
              validation: (rule) => rule.required(),
            },
            {
              name: "fileName",
              type: "string",
              title: "File Name",
            },
            {
              name: "shouldRenderPdf",
              type: "boolean",
              title: "Render PDF",
              description: "If the file is a PDF, display it on the page.",
              initialValue: true,
            },
            {
              name: "pdfHeight",
              type: "number",
              title: "PDF Display Height",
              description:
                "Height for the PDF display, leave empty for auto scaling.",
              hidden: ({ parent }) => !parent?.shouldRenderPdf,
              validation: (rule) => rule.max(5000).min(50),
            },
          ],
        },
      ],
    }),
  ],
});
