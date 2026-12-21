const hasAsset = (image: unknown) =>
  typeof image === "object" &&
  image !== null &&
  "asset" in image &&
  Boolean(image.asset);

/** Whether a value is a banner whose image fills it, leaving no background. */
export const isOverlayBanner = (section: unknown) =>
  typeof section === "object" &&
  section !== null &&
  "layout" in section &&
  section.layout === "overlay";

export const hasBannerImage = (section: unknown) =>
  typeof section === "object" &&
  section !== null &&
  "image" in section &&
  hasAsset(section.image);

/**
 * Whether a section is a banner that ignores its content width, as all do
 * unless their text is beside an image.
 */
export const isBannerWidthFixed = (section: unknown) =>
  typeof section === "object" &&
  section !== null &&
  "_type" in section &&
  section._type === "heroSection" &&
  (isOverlayBanner(section) ||
    ("layout" in section && section.layout === "centered") ||
    !hasBannerImage(section));
