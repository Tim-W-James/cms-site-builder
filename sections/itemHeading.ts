/**
 * The level for headings of items in a section: under the section's own
 * heading, or in its place when it has none, so no level is skipped.
 */
export const itemHeading = (sectionHeading: string | null | undefined) =>
  sectionHeading ? "h3" : "h2";
