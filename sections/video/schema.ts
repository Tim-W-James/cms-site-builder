import { PlayIcon } from "@sanity/icons/Play";
import { defineType } from "sanity";
import { videoFields } from "@/schemas/fields/mediaFields";
import { headingField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "videoSection",
  title: "Video",
  description: "A YouTube or Vimeo video.",
  type: "object",
  icon: PlayIcon,
  fields: [headingField(), ...videoFields(), ...sharedFields()],
  preview: {
    select: { title: "title", subtitle: "url" },
    prepare: ({ title, subtitle }) => ({ title: title ?? "Video", subtitle }),
  },
});
