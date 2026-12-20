import { ImagesIcon } from "@sanity/icons/Images";
import { defineType } from "sanity";
import { galleryFields } from "@/schemas/fields/mediaFields";
import { headingField, introField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "gallerySection",
  title: "Gallery",
  description:
    "A set of images with optional captions. Visitors can click one to enlarge it.",
  type: "object",
  icon: ImagesIcon,
  fields: [headingField(), introField(), ...galleryFields(), ...sharedFields()],
  preview: {
    select: { title: "heading", images: "images", media: "images.0" },
    prepare: ({ title, images, media }) => ({
      title: title ?? "Gallery",
      subtitle: `${Array.isArray(images) ? images.length : 0} images`,
      media,
    }),
  },
});
