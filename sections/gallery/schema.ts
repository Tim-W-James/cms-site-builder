import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  columnsField,
  headingField,
  introField,
  styleField,
} from "@/sections/fields";

export default defineType({
  name: "gallerySection",
  title: "Gallery",
  description: "A grid of images with optional captions.",
  type: "object",
  icon: ImagesIcon,
  fields: [
    headingField(),
    introField(),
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
          ],
        }),
      ],
      options: { layout: "grid" },
      validation: (rule) => rule.min(1),
    }),
    columnsField(),
    styleField(),
  ],
  preview: {
    select: { title: "heading", images: "images", media: "images.0" },
    prepare: ({ title, images, media }) => ({
      title: title ?? "Gallery",
      subtitle: `${Array.isArray(images) ? images.length : 0} images`,
      media,
    }),
  },
});
