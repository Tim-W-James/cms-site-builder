import { isPathSegment } from "@/lib/pagePath";

/** The link names of a page's sections, from its `sections` in any state of completion. */
export const readAnchors = (sections: unknown): string[] =>
  Array.isArray(sections)
    ? sections.flatMap((section: unknown) =>
        typeof section === "object" &&
        section !== null &&
        "anchor" in section &&
        typeof section.anchor === "string"
          ? [section.anchor]
          : [],
      )
    : [];

/** Returns `true` for a valid link name, otherwise a message for editors. */
export const validateAnchor = (
  anchor: string | undefined,
  pageAnchors: string[],
): true | string => {
  if (!anchor) {
    return true;
  }
  if (!isPathSegment(anchor)) {
    return "Use only lowercase letters, numbers and single hyphens, e.g. our-prices.";
  }
  return pageAnchors.filter((other) => other === anchor).length > 1
    ? "Another section on this page has the same link name. Choose a different one."
    : true;
};

/** Returns `true` when a link's section or heading is on the page, otherwise a message for editors. */
export const validateSectionLink = (
  section: string,
  linkNames: string[],
): true | string => {
  if (linkNames.includes(section)) {
    return true;
  }
  return linkNames.length > 0
    ? `That page doesn't have a section with this link name. It has: ${linkNames.join(", ")}.`
    : "That page has no headings in its text, and none of its sections have a link name yet. Open the section you want and fill in its Link name.";
};
