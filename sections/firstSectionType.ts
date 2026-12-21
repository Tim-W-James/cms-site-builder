/**
 * The type of the first section visitors can see, from a page's `sections` in
 * any state of completion. A Banner in that place provides the page's `<h1>`.
 */
export const firstSectionType = (sections: unknown): string | undefined => {
  if (!Array.isArray(sections)) {
    return;
  }
  const first: unknown = sections.find(
    (section: unknown) =>
      typeof section === "object" &&
      section !== null &&
      !("isHidden" in section && section.isHidden === true),
  );
  return typeof first === "object" &&
    first !== null &&
    "_type" in first &&
    typeof first._type === "string"
    ? first._type
    : undefined;
};
