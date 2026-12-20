import { SortIcon } from "@sanity/icons/Sort";
import { defineArrayMember, defineField, defineType } from "sanity";
import { siteConfig } from "@/site.config";

const title = `${siteConfig.modules.projects.title} order`;

export default defineType({
  name: "projectOrder",
  title,
  description: "Choose which projects visitors see first.",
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
  ],
  preview: {
    prepare: () => ({ title }),
  },
});
