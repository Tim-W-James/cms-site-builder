import { defineField, defineType } from "sanity";

const hasAsset = (parent: unknown) =>
  typeof parent === "object" && parent !== null && "asset" in parent;

/** An image with the hotspot enabled and alt text required once uploaded. */
export default defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Image description",
      description:
        'Describe what the image shows, e.g. "Jane presenting at a conference". Read aloud to visitors using screen readers and used by search engines. Leave blank only if the image is purely decorative.',
      type: "string",
      validation: (rule) =>
        rule
          .custom((value, { parent }) =>
            value || !hasAsset(parent)
              ? true
              : "Describe the image for visitors who can't see it.",
          )
          .warning(),
    }),
  ],
});
