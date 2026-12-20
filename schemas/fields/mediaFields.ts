import { defineArrayMember, defineField } from "sanity";
import { artworkAvailabilities } from "@/lib/artwork";
import { parseVideoUrl, videoShapes } from "@/lib/video";
import { columnsField } from "@/sections/fields";

const isVimeo = (video: unknown) =>
  typeof video === "object" &&
  video !== null &&
  "url" in video &&
  typeof video.url === "string" &&
  parseVideoUrl(video.url)?.provider === "vimeo";

/** A YouTube or Vimeo video, in its own section or within text. */
export const videoFields = () => [
  defineField({
    name: "url",
    title: "Video address",
    description:
      "Copy the address from your browser while watching the video on YouTube or Vimeo, e.g. https://www.youtube.com/watch?v=…",
    type: "url",
    validation: (rule) =>
      rule
        .required()
        .custom((value) =>
          !value || parseVideoUrl(value)
            ? true
            : "This doesn't look like a YouTube or Vimeo video address.",
        ),
  }),
  defineField({
    name: "title",
    title: "Video title",
    description:
      'Describes the video for visitors using screen readers, e.g. "Tour of our studio".',
    type: "string",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "coverImage",
    title: "Cover image",
    description:
      "Shown until a visitor presses play. YouTube videos use YouTube's own image if you leave this blank.",
    type: "image",
    options: { hotspot: true },
    validation: (rule) =>
      rule
        .custom((value, { parent }) =>
          isVimeo(parent) && !value?.asset
            ? "Add a cover image. Without one, visitors see a plain panel until they press play."
            : true,
        )
        .warning(),
  }),
  defineField({
    name: "shape",
    title: "Shape",
    description: "Match the video's own shape to avoid black bars around it.",
    type: "string",
    options: { list: [...videoShapes], layout: "radio" },
    initialValue: "widescreen",
  }),
  defineField({
    name: "caption",
    title: "Caption",
    description: "Optional text shown under the video.",
    type: "string",
  }),
];

/** A set of images and how they're arranged, in its own section or within text. */
export const galleryFields = () => [
  defineField({
    name: "images",
    title: "Images",
    description:
      "Drag to reorder. Select several files at once to upload them together.",
    type: "array",
    of: [
      defineArrayMember({
        name: "galleryImage",
        title: "Image",
        type: "image",
        options: { hotspot: true },
        fieldsets: [
          {
            name: "artwork",
            title: "Artwork details",
            description: "Optional. Shown under the image, for works of art.",
            options: { collapsible: true, collapsed: true },
          },
        ],
        fields: [
          defineField({
            name: "alt",
            title: "Image description",
            description:
              "Describe what the image shows. Read aloud to visitors using screen readers and used by search engines.",
            type: "string",
            validation: (rule) =>
              rule
                .required()
                .warning("Describe the image for visitors who can't see it."),
          }),
          defineField({
            name: "caption",
            title: "Caption",
            description: "Optional text shown under the image.",
            type: "string",
          }),
          defineField({
            name: "title",
            title: "Title",
            type: "string",
            fieldset: "artwork",
          }),
          defineField({
            name: "medium",
            title: "Medium",
            description: 'e.g. "Oil on linen, 2025"',
            type: "string",
            fieldset: "artwork",
          }),
          defineField({
            name: "dimensions",
            title: "Size",
            description: 'e.g. "60 × 90 cm"',
            type: "string",
            fieldset: "artwork",
          }),
          defineField({
            name: "availability",
            title: "Availability",
            description: "Leave blank to say nothing about it.",
            type: "string",
            fieldset: "artwork",
            options: {
              list: [...artworkAvailabilities],
              layout: "radio",
              direction: "horizontal",
            },
          }),
        ],
      }),
    ],
    options: { layout: "grid" },
    validation: (rule) => rule.min(1),
  }),
  defineField({
    name: "layout",
    title: "Shape",
    description:
      "Original proportions suits photography; images then run down each column in turn. Either way, visitors can click an image to see all of it.",
    type: "string",
    options: {
      list: [
        { title: "Cropped to squares", value: "square" },
        { title: "Original proportions", value: "original" },
      ],
      layout: "radio",
    },
    initialValue: "square",
  }),
  columnsField(),
];
