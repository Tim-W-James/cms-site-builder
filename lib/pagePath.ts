const maxPathLength = 96;
const pathPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const combiningMarks = /[̀-ͯ]/gu;
const nonAlphanumericRuns = /[^a-z0-9]+/gu;
const edgeHyphens = /^-+|-+$/gu;

/**
 * Top-level paths the website serves itself. A page with one of these paths
 * would be unreachable or would shadow a built-in route.
 */
export const reservedPaths = [
  "api",
  "blog",
  "files",
  "opengraph-image",
  "projects",
  "robots.txt",
  "sitemap.xml",
  "studio",
] as const;

const reservedPathSet: ReadonlySet<string> = new Set(reservedPaths);

/** Converts a title to a URL path segment, e.g. "Café & Bar" to "cafe-bar". */
export const slugify = (title: string) =>
  title
    .normalize("NFKD")
    .replace(combiningMarks, "")
    .toLowerCase()
    .replace(nonAlphanumericRuns, "-")
    .replace(edgeHyphens, "")
    .slice(0, maxPathLength)
    .replace(edgeHyphens, "");

/** Whether text can be used in a web address as it is, e.g. "about-us". */
export const isPathSegment = (value: string) => pathPattern.test(value);

/** Returns `true` for a valid page path, otherwise a message for editors. */
export const validatePagePath = (path: string | undefined): true | string => {
  if (!path) {
    return "Add a path so the page has a web address.";
  }
  if (!isPathSegment(path)) {
    return "Use only lowercase letters, numbers and single hyphens, e.g. about-us.";
  }
  if (reservedPathSet.has(path)) {
    return `"${path}" is used by the website itself. Choose another path.`;
  }
  return true;
};

/** The `path.current` of a document, or `undefined` if it has none. */
export const readPath = (document: unknown) => {
  if (typeof document !== "object" || document === null) {
    return;
  }
  const path = "path" in document ? document.path : undefined;
  return typeof path === "object" &&
    path !== null &&
    "current" in path &&
    typeof path.current === "string"
    ? path.current
    : undefined;
};
