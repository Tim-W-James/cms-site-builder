import { StarIcon } from "@sanity/icons/Star";
import { defineArrayMember, defineField, defineType } from "sanity";
import { publicEnv } from "@/lib/env/public";
import { buttonsField, sharedFields } from "@/sections/fields";

export const heroLayouts = [
  { title: "Text beside image", value: "split" },
  { title: "Text over image", value: "overlay" },
  { title: "Centred text", value: "centered" },
] as const;

const maxVideoMegabytes = 15;
const bytesPerMegabyte = 1_000_000;

const isOverlay = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  "layout" in parent &&
  parent.layout === "overlay";

const hasAsset = (image: unknown) =>
  typeof image === "object" &&
  image !== null &&
  "asset" in image &&
  Boolean(image.asset);

export default defineType({
  name: "heroSection",
  title: "Banner",
  description:
    "A large heading with optional image and buttons. As the first section, its heading replaces the page title.",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      description: "Short and clear, e.g. your name and what you do.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      description: "One or two sentences under the heading.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "image",
      title: "Image",
      description:
        "A large, high-quality photo works best. Set the focus point so the important part stays visible when cropped.",
      type: "imageWithAlt",
      hidden: ({ parent }) => parent?.layout === "centered",
    }),
    buttonsField(),
    defineField({
      name: "layout",
      title: "Layout",
      description:
        "Text over image darkens the image so the text stays readable.",
      type: "string",
      options: { list: [...heroLayouts], layout: "radio" },
      initialValue: "split",
    }),
    defineField({
      name: "isFullHeight",
      title: "Fill the screen",
      description:
        "Makes the image as tall as the visitor's screen. Best as the first section.",
      type: "boolean",
      initialValue: false,
      hidden: ({ parent }) => parent?.layout !== "overlay",
    }),
    defineField({
      name: "video",
      title: "Background video",
      description: `Optional. Plays silently on repeat over the image, with a pause button. Use a short MP4, under ${maxVideoMegabytes} MB. Visitors who ask their device for less movement see the image instead.`,
      type: "file",
      options: { accept: "video/mp4" },
      hidden: ({ parent }) => !isOverlay(parent),
      validation: (rule) => [
        rule.custom((value, { parent }) =>
          value?.asset &&
          isOverlay(parent) &&
          !(
            typeof parent === "object" &&
            parent !== null &&
            "image" in parent &&
            hasAsset(parent.image)
          )
            ? "Add an image as well. It's shown while the video loads."
            : true,
        ),
        rule
          .custom(async (value, { getClient }) => {
            if (!value?.asset?._ref) {
              return true;
            }
            const size = await getClient({
              apiVersion: publicEnv.apiVersion,
            }).fetch<number | null>("*[_id == $id][0].size", {
              id: value.asset._ref,
            });
            return (size ?? 0) > maxVideoMegabytes * bytesPerMegabyte
              ? `This video is over ${maxVideoMegabytes} MB, so it will be slow to appear. Shorten it or export it at a lower quality.`
              : true;
          })
          .warning(),
      ],
    }),
    defineField({
      name: "moreImages",
      title: "Slideshow images",
      description:
        "Optional. The banner fades from the main image through these and back, with a pause button.",
      type: "array",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      options: { layout: "grid" },
      hidden: ({ parent }) => !isOverlay(parent) || hasAsset(parent?.video),
      validation: (rule) => rule.max(8),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", media: "image" },
    prepare: ({ title, media }) => ({ title, subtitle: "Banner", media }),
  },
});
