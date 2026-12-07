const webUrlPattern = /^https?:/iu;

/** Whether a link opens a web page, as opposed to e.g. `mailto:` or `tel:`. */
export const isWebUrl = (url: unknown) =>
  typeof url === "string" && webUrlPattern.test(url);
