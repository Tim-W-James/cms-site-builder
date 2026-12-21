import {
  type ConditionalProperty,
  defineArrayMember,
  defineField,
} from "sanity";
import { readAnchors, validateAnchor } from "@/lib/sectionAnchor";
import { headingLinksField } from "@/schemas/fields/headingLinksField";

/** Optional heading shown above a section's content. */
export const headingField = (description?: string) =>
  defineField({
    name: "heading",
    title: "Heading",
    description,
    type: "string",
  });

/** Optional short text under the section heading. */
export const introField = () =>
  defineField({
    name: "intro",
    title: "Introduction",
    description: "Optional text shown under the heading.",
    type: "simpleText",
  });

/** Up to two buttons, e.g. a main action and a secondary one. */
export const buttonsField = () =>
  defineField({
    name: "buttons",
    title: "Buttons",
    description: "Up to two buttons. The first is usually the main action.",
    type: "array",
    of: [defineArrayMember({ type: "button" })],
    validation: (rule) => rule.max(2),
  });

/** Names a section so links can go straight to it; becomes its `id` on the page. */
const anchorField = () =>
  defineField({
    name: "anchor",
    title: "Link name",
    description:
      'Optional. A short name such as "pricing", so the menu, buttons and other links can go straight to this section. Changing it breaks links that use it.',
    type: "string",
    validation: (rule) =>
      rule.custom((value, { document }) =>
        validateAnchor(value, readAnchors(document?.sections)),
      ),
  });

/** Whether a section has a heading that links can go to. */
const hasLinkableHeading = (section: unknown) =>
  typeof section === "object" &&
  section !== null &&
  (("anchor" in section && Boolean(section.anchor)) ||
    // Headings within text are named after their own words
    ("_type" in section && section._type === "richTextSection"));

/** Takes a section off the page without losing its content. */
const hiddenField = () =>
  defineField({
    name: "isHidden",
    title: "Hide this section",
    description:
      "Takes it off the page but keeps it here for later. Publish after changing this. Links to it go to the top of the page instead.",
    type: "boolean",
    initialValue: false,
  });

/** Background and width options. */
const styleField = (
  initialValue?: Partial<Record<"background" | "width", string>>,
  hidden?: ConditionalProperty,
) =>
  defineField({
    name: "style",
    title: "Appearance",
    type: "sectionStyle",
    initialValue,
    hidden,
  });

/**
 * Options every section has, for the end of its `fields`: a link name, copy
 * link buttons, hiding and appearance. Pass the section's usual background or width, and when to
 * leave appearance out because it would have no effect.
 */
export const sharedFields = (
  style?: Parameters<typeof styleField>[0],
  isStyleHidden?: ConditionalProperty,
) => [
  anchorField(),
  headingLinksField({ hidden: ({ parent }) => !hasLinkableHeading(parent) }),
  hiddenField(),
  styleField(style, isStyleHidden),
];

/** A column-count choice for grid sections. */
export const columnsField = () =>
  defineField({
    name: "columns",
    title: "Columns on wide screens",
    description: "Phones always show one column.",
    type: "number",
    options: { list: [2, 3, 4], layout: "radio", direction: "horizontal" },
    initialValue: 3,
  });
