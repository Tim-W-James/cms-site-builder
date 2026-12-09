import { defineArrayMember, defineField } from "sanity";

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

/** Background and width options shared by every section. */
export const styleField = (
  initialValue?: Partial<Record<"background" | "width", string>>,
) =>
  defineField({
    name: "style",
    title: "Appearance",
    type: "sectionStyle",
    initialValue,
  });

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
