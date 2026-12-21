import { type ConditionalProperty, defineField } from "sanity";

/** Whether visitors can copy a link to a heading. */
export const headingLinksField = ({
  group,
  hidden,
  initialValue = false,
}: {
  group?: string;
  hidden?: ConditionalProperty;
  initialValue?: boolean;
} = {}) =>
  defineField({
    name: "hasHeadingLinks",
    title: "Show copy link buttons",
    description:
      "Adds a small button beside each heading, so visitors can copy a link straight to that part of the page.",
    type: "boolean",
    group,
    hidden,
    initialValue,
  });
