import type { HeadingIds } from "@/lib/headingIds";
import type { Section, SectionOf } from "@/lib/sanity/queries";

export type SectionType = Section["_type"];

/** Props every section component receives. */
export type SectionProps<T extends SectionType> = {
  section: SectionOf<T>;
  /** Whether this is the page's first section, so it can render the page's `<h1>`. */
  isFirst: boolean;
  /** Names for the headings in the section's `content`, if it has any. */
  headingIds?: HeadingIds;
};
