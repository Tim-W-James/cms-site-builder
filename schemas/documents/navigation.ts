import { MasterDetailIcon } from "@sanity/icons/MasterDetail";
import { MenuIcon } from "@sanity/icons/Menu";
import {
  defineArrayMember,
  defineField,
  defineType,
  type SanityDocument,
  type ValidationContext,
} from "sanity";
import { publicEnv } from "@/lib/env/public";
import { type MenuRowItem, menuWidthWarning } from "@/lib/menuWidth";
import { resolveTheme, type ThemeInput } from "@/lib/theme/resolveTheme";
import type { Navigation } from "@/sanity.types";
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
    defineField({
      name: "isOnRight",
      title: "Show on the right",
      description:
        "Sets this link apart from the others, as the Split layout does with buttons.",
      type: "boolean",
      initialValue: false,
      hidden: ({ document, parent }) =>
        document?.layout !== "split" || parent?.isButton === true,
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
  {
    title: "Split: links next to the logo, with buttons on the right",
    value: "split",
  },
  { title: "Centred: links underneath the logo", value: "centered" },
  { title: "Menu button: links hidden until it's opened", value: "button" },
  { title: "Side: links down the left of the page", value: "side" },
] as const;

const smallScreenLayouts = [
  { title: "Menu button at the top", value: "button" },
  { title: "Tab bar at the bottom, like a mobile app", value: "tabs" },
] as const;

const isMenuHidden = ({ document }: { document?: SanityDocument }) =>
  document?.isHidden === true;

/** A side menu has a column of its own, so it can't be over or across the page. */
const isNotAcrossTop = ({ document }: { document?: SanityDocument }) =>
  isMenuHidden({ document }) || document?.layout === "side";

type MenuItems = NonNullable<Navigation["items"]>;

const menuSurroundingsQuery = `{
  "siteTitle": *[_type == "settings"][0].title,
  "theme": *[_type == "branding"][0].theme,
  "logoAspectRatio": *[_type == "branding"][0].logo.asset->metadata.dimensions.aspectRatio,
  "pages": *[_id in $pageIds]{_id, title}
}`;

type MenuSurroundings = {
  siteTitle: string | null;
  theme: ThemeInput;
  logoAspectRatio: number | null;
  pages: { _id: string; title: string | null }[];
};

const linkedPageId = (item: MenuItems[number]) =>
  item._type === "navLink" ? item.link?.page?._ref : undefined;

const itemKind = (item: MenuItems[number]): MenuRowItem["kind"] => {
  if (item._type === "navGroup") {
    return "group";
  }
  return item.isButton ? "button" : "link";
};

/** Only layouts that show the links in a row can run out of width. */
const checkMenuWidth = async (
  items: MenuItems | undefined,
  { document, getClient }: ValidationContext,
) => {
  if (
    !items?.length ||
    isNotAcrossTop({ document }) ||
    document?.layout === "button"
  ) {
    return true;
  }
  const { siteTitle, theme, logoAspectRatio, pages } = await getClient({
    apiVersion: publicEnv.apiVersion,
  })
    .withConfig({ perspective: "drafts" })
    .fetch<MenuSurroundings>(menuSurroundingsQuery, {
      pageIds: items.flatMap((item) => linkedPageId(item) ?? []),
    });
  const { hasModeToggle, textStyles } = resolveTheme(theme);
  const pageTitles = new Map(pages.map(({ _id, title }) => [_id, title]));
  return (
    menuWidthWarning({
      items: items.map((item) => ({
        kind: itemKind(item),
        label: item.label ?? pageTitles.get(linkedPageId(item) ?? "") ?? "",
        hasIcon: Boolean(item.icon),
      })),
      beside:
        document?.layout === "centered"
          ? undefined
          : { siteTitle: siteTitle ?? "", logoAspectRatio, hasModeToggle },
      isFullWidth: document?.isFullWidth === true,
      textStyles,
    }) ?? true
  );
};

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
        "A slim row above the menu for things visitors look for often, such as a login page. To add your contact details or social media, open Settings and choose where each one is shown.",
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
      validation: (rule) => rule.custom(checkMenuWidth).warning(),
    }),
    defineField({
      name: "layout",
      title: "Layout",
      description:
        "How the logo and links are arranged on wide screens. With Split, a link can also go on the right: open it under Menu items and turn on Show on the right.",
      type: "string",
      options: { list: [...menuLayouts], layout: "radio" },
      initialValue: "standard",
      hidden: isMenuHidden,
    }),
    defineField({
      name: "isFullWidth",
      title: "Use the full width of the screen",
      description:
        "Spreads the menu, the links above it, the announcement and the footer to the edges of wide screens. This leaves room for more menu items. Pages have their own option for their content.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isOverBanner",
      title: "Show over the banner",
      description:
        "Places the menu on top of the opening photo, on pages that start with a Banner using the Text over image layout. Suits a light-coloured logo.",
      type: "boolean",
      initialValue: false,
      hidden: isNotAcrossTop,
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
  ],
  preview: {
    prepare: () => ({ title: "Menu" }),
  },
});
