import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";
import { parseVideoUrl } from "@/lib/video";
import { headingField, styleField } from "@/sections/fields";

export default defineType({
  name: "videoSection",
  title: "Video",
  description: "A YouTube or Vimeo video.",
  type: "object",
  icon: PlayIcon,
  fields: [
    headingField(),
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
      name: "caption",
      title: "Caption",
      description: "Optional text shown under the video.",
      type: "string",
    }),
    styleField(),
  ],
  preview: {
    select: { title: "title", subtitle: "url" },
    prepare: ({ title, subtitle }) => ({ title: title ?? "Video", subtitle }),
  },
});
