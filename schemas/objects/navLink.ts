import { LinkIcon } from "@sanity/icons/Link";
import { defineArrayMember, defineField, type ValidationContext } from "sanity";
import { menuIcons } from "@/lib/menuIcons";
import MenuIconInput from "@/schemas/fields/MenuIconInput";

const isPageLink = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  "link" in parent &&
  typeof parent.link === "object" &&
  parent.link !== null &&
  "type" in parent.link &&
  parent.link.type === "page";

/** An optional icon, offered as a grid of pictures. */
export const iconField = () =>
  defineField({
    name: "icon",
    title: "Icon",
    description: "Optional. Shown beside the label, and above it in a tab bar.",
    type: "string",
    options: { list: [...menuIcons] },
    components: { input: MenuIconInput },
  });

/** A labelled link, as used in the menu, above it and in the announcement. */
export const navLink = defineArrayMember({
  name: "navLink",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      description:
        "The text visitors see. Leave blank to use the page's title.",
      type: "string",
      validation: (rule) =>
        rule.custom((value, { parent }: ValidationContext) =>
          value || isPageLink(parent)
            ? true
            : "Add the text visitors will see.",
        ),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "link",
      validation: (rule) => rule.required(),
    }),
    iconField(),
  ],
  preview: {
    select: { label: "label", pageTitle: "link.page.title", url: "link.url" },
    prepare: ({ label, pageTitle, url }) => ({
      title: label ?? pageTitle ?? "Untitled link",
      subtitle: url,
    }),
  },
});
