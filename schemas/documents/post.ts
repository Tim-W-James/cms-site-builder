import { ComposeIcon } from "@sanity/icons/Compose";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingLinksField } from "@/schemas/fields/headingLinksField";
import { pathField } from "@/schemas/fields/pathField";

export default defineType({
  name: "post",
  title: "Blog post",
  description: "An article on your blog, listed newest first.",
  type: "document",
  icon: ComposeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    pathField("content"),
    defineField({
      name: "publishedAt",
      title: "Date",
      description:
        "Shown on the post and used to sort the blog. Set it yourself to back-date a post.",
      type: "date",
      group: "content",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      description:
        "One or two sentences shown in post lists, and in search results if there's no search description.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) =>
        rule.max(200).warning("Keep summaries short so lists stay tidy."),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      description: "Shown at the top of the post and in post lists.",
      type: "imageWithAlt",
      group: "content",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      description:
        "Optional topics, e.g. Weddings. Press Enter after each one. Visitors can click one to see every post with it, so reuse the same tags.",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "content",
      title: "Post",
      type: "richText",
      group: "content",
    }),
    headingLinksField({ group: "content", initialValue: true }),
    defineField({
      name: "seo",
      title: "Search & sharing",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", date: "publishedAt", media: "coverImage" },
    prepare: ({ title, date, media }) => ({
      title: title ?? "Untitled post",
      subtitle: date,
      media,
    }),
  },
});
