import { SparklesIcon } from "@sanity/icons/Sparkles";
import { defineArrayMember, defineField } from "sanity";
import { menuIcons } from "@/lib/menuIcons";
import MenuIconInput from "@/schemas/fields/MenuIconInput";

const iconTitles: ReadonlyMap<unknown, string> = new Map(
  menuIcons.map(({ title, value }) => [value, title]),
);

const hasLink = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  "link" in parent &&
  Boolean(parent.link);

/** An icon within a line of rich text. */
export const inlineIcon = defineArrayMember({
  name: "inlineIcon",
  title: "Icon",
  type: "object",
  icon: SparklesIcon,
  // `link` starts as a page link, which would make this optional field required
  initialValue: { link: undefined },
  fields: [
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: { list: [...menuIcons] },
      components: { input: MenuIconInput },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tooltip",
      title: "Tooltip",
      description:
        "Optional. Shown when visitors point at the icon, and read aloud by screen readers. If the icon has a link, say where it goes.",
      type: "string",
      validation: (rule) =>
        rule.custom((value, { parent }) =>
          value || !hasLink(parent)
            ? true
            : "Say where the link goes, as an icon alone isn't clear to everyone.",
        ),
    }),
    defineField({
      name: "link",
      title: "Link",
      description: "Optional. Makes the icon clickable.",
      type: "link",
    }),
  ],
  preview: {
    select: { icon: "icon", tooltip: "tooltip" },
    prepare: ({ icon, tooltip }) => ({
      title: tooltip || iconTitles.get(icon) || "Icon",
    }),
  },
});
