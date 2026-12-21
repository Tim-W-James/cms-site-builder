import { SortIcon } from "@sanity/icons/Sort";
import { defineArrayMember, defineField, defineType } from "sanity";
import { siteConfig } from "@/site.config";

const title = `${siteConfig.modules.projects.title} page`;

export default defineType({
  name: "projectOrder",
  title,
  description:
    "Choose which projects visitors see first and how the list looks.",
  type: "document",
  icon: SortIcon,
  fields: [
    defineField({
      name: "projects",
      title: "Projects to show first",
      description:
        "Drag to reorder. Projects you don't add here are shown after these, newest first, so you only need to add the ones you want at the top.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "project" }],
          // Lets a project be deleted without removing it from here first
          weak: true,
          options: { disableNew: true },
        }),
      ],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "imageShape",
      title: "Cover images",
      description:
        "Original proportions suits photography and artwork, where cropping matters more than a tidy grid.",
      type: "string",
      options: {
        list: [
          { title: "Cropped to the same shape", value: "cropped" },
          { title: "Original proportions", value: "original" },
        ],
        layout: "radio",
      },
      initialValue: "cropped",
    }),
    defineField({
      name: "isFullWidth",
      title: "Use the full width of the screen",
      description:
        "Spreads the projects to the edges of wide screens, with a fourth column on the widest. Also applies to category pages.",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    prepare: () => ({ title }),
  },
});
