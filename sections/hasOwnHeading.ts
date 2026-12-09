import type { Section } from "@/lib/sanity/queries";

/** Whether the page's first section renders the page's `<h1>` itself. */
export const hasOwnHeading = (sections: Section[] | null | undefined) =>
  sections?.[0]?._type === "heroSection";
