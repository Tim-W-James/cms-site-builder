import { LinkIcon } from "@sanity/icons/Link";
import { MasterDetailIcon } from "@sanity/icons/MasterDetail";
import { MenuIcon } from "@sanity/icons/Menu";
import {
  defineArrayMember,
  defineField,
  defineType,
  type ValidationContext,
} from "sanity";

const isPageLink = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  "link" in parent &&
  typeof parent.link === "object" &&
  parent.link !== null &&
  "type" in parent.link &&
  parent.link.type === "page";

const navLink = defineArrayMember({
  name: "navLink",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      description:
        "The text shown in the menu. Leave blank to use the page's title.",
      type: "string",
      validation: (rule) =>
        rule.custom((value, { parent }: ValidationContext) =>
          value || isPageLink(parent)
            ? true
            : "Add the text to show in the menu.",
        ),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "link",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { label: "label", pageTitle: "link.page.title", url: "link.url" },
    prepare: ({ label, pageTitle, url }) => ({
      title: label ?? pageTitle ?? "Untitled link",
      subtitle: url,
    }),
  },
});

const navGroup = defineArrayMember({
  name: "navGroup",
  title: "Dropdown",
  type: "object",
  icon: MasterDetailIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      description:
        "The text shown in the menu. Its links appear when it's opened.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [navLink],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: "label", links: "links" },
    prepare: ({ title, links }) => ({
      title: title ?? "Untitled dropdown",
      subtitle: `Dropdown with ${Array.isArray(links) ? links.length : 0} links`,
    }),
  },
});

export default defineType({
  name: "navigation",
  title: "Menu",
  description: "The links at the top of every page.",
  type: "document",
  icon: MenuIcon,
  fields: [
    defineField({
      name: "items",
      title: "Menu items",
      description:
        "Shown left to right; drag to reorder. Add a Link for a single page, or a Dropdown to group several. Tip: start with a link to your Home Page.",
      type: "array",
      of: [navLink, navGroup],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Menu" }),
  },
});
