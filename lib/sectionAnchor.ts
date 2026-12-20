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

/** Returns `true` when a link's section is on the page, otherwise a message for editors. */
export const validateSectionLink = (
  section: string,
  pageAnchors: string[],
): true | string => {
  if (pageAnchors.includes(section)) {
    return true;
  }
  return pageAnchors.length > 0
    ? `That page doesn't have a section with this link name. It has: ${pageAnchors.join(", ")}.`
    : "None of that page's sections have a link name yet. Open the section you want and fill in its Link name.";
};
