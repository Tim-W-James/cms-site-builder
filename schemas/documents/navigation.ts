import { MasterDetailIcon } from "@sanity/icons/MasterDetail";
import { MenuIcon } from "@sanity/icons/Menu";
import {
  defineArrayMember,
  defineField,
  defineType,
  type SanityDocument,
} from "sanity";
import { iconField, navLink } from "@/schemas/objects/navLink";

/** A link directly in the menu, which can stand out as a button. */
const menuLink = defineArrayMember({
  ...navLink,
  fields: [
    ...navLink.fields,
    defineField({
      name: "isButton",
      title: "Show as a button",
      description:
        'Makes one important link stand out, e.g. "Book now". Tab bars show it like any other link.',
      type: "boolean",
      initialValue: false,
    }),
  ],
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
    iconField(),
  ],
  preview: {
    select: { title: "label", links: "links" },
    prepare: ({ title, links }) => ({
      title: title ?? "Untitled dropdown",
      subtitle: `Dropdown with ${Array.isArray(links) ? links.length : 0} links`,
    }),
  },
});

const menuLayouts = [
  {
    title: "Standard: logo on the left, links on the right",
    value: "standard",
  },
  { title: "Left: links next to the logo", value: "left" },
  { title: "Centred: links underneath the logo", value: "centered" },
  { title: "Menu button: links hidden until it's opened", value: "button" },
  { title: "Side: links down the left of the page", value: "side" },
  {
    title: "Over the banner: on top of the page's opening photo",
    value: "hero",
  },
] as const;

const smallScreenLayouts = [
  { title: "Menu button at the top", value: "button" },
  { title: "Tab bar at the bottom, like a mobile app", value: "tabs" },
] as const;

const isMenuHidden = ({ document }: { document?: SanityDocument }) =>
  document?.isHidden === true;

export default defineType({
  name: "navigation",
  title: "Menu",
  description: "The links at the top of every page, and how they're arranged.",
  type: "document",
  icon: MenuIcon,
  fieldsets: [
    {
      name: "topLinks",
      title: "Links above the menu",
      description:
        "A slim row above the menu for things visitors look for often, such as a phone number, social media or a login page.",
    },
  ],
  fields: [
    defineField({
      name: "items",
      title: "Menu items",
      description:
        "Shown in this order; drag to reorder. Add a Link for a single page, or a Dropdown to group several. Tip: start with a link to your Home Page.",
      type: "array",
      of: [menuLink, navGroup],
    }),
    defineField({
      name: "layout",
      title: "Layout",
      description:
        "How the logo and links are arranged on wide screens. Over the banner applies to pages that start with a Banner using the Text over image layout, and suits a light-coloured logo; other pages use the standard layout.",
      type: "string",
      options: { list: [...menuLayouts], layout: "radio" },
      initialValue: "standard",
      hidden: isMenuHidden,
    }),
    defineField({
      name: "smallScreenLayout",
      title: "Layout on phones and tablets",
      description:
        "A tab bar shows up to five items, with the rest under More. Add an icon to each menu item to go with it.",
      type: "string",
      options: { list: [...smallScreenLayouts], layout: "radio" },
      initialValue: "button",
      hidden: isMenuHidden,
    }),
    defineField({
      name: "isSticky",
      title: "Keep the menu visible while scrolling",
      description:
        "The menu stays at the top of the screen on long pages. Side menus and tab bars always stay visible.",
      type: "boolean",
      initialValue: false,
      hidden: isMenuHidden,
    }),
    defineField({
      name: "isHidden",
      title: "Hide the menu",
      description:
        "Removes the logo and menu from the top of every page. Visitors can then only move around through links on your pages, so this best suits one-page websites.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "topLinks",
      title: "Links",
      type: "array",
      fieldset: "topLinks",
      of: [navLink],
    }),
    defineField({
      name: "hasContactLinks",
      title: "Include contact details and social media",
      description: "Adds the email, phone, address and profiles from Settings.",
      type: "boolean",
      fieldset: "topLinks",
      initialValue: false,
    }),
  ],
  preview: {
    prepare: () => ({ title: "Menu" }),
  },
});
