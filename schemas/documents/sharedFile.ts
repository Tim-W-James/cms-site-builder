import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineField, defineType } from "sanity";
import { slugify, validatePagePath } from "@/lib/pagePath";

export default defineType({
  name: "sharedFile",
  title: "File",
  description:
    "A file with a web address that never changes, even when you replace the file. Useful for things you share elsewhere, such as a CV linked from LinkedIn.",
  type: "document",
  icon: DocumentPdfIcon,
  fields: [
    defineField({
      name: "title",
      title: "Name",
      description: 'For finding it in the list, e.g. "CV".',
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Web address",
      description:
        "The file's address is yoursite.com/files/ followed by this. Share that address, not the file's own.",
      type: "slug",
      options: { source: "title", slugify: (title: string) => slugify(title) },
      validation: (rule) =>
        rule.custom((value) => validatePagePath(value?.current)),
    }),
    defineField({
      name: "file",
      title: "File",
      description:
        "Upload a new version here whenever it changes; the address stays the same.",
      type: "file",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", name: "name.current" },
    prepare: ({ title, name }) => ({
      title,
      subtitle: name ? `/files/${name}` : "No web address yet",
    }),
  },
});
