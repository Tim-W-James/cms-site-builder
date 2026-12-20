/** The `id` of `<main>`, which the skip link jumps to. */
export const mainContentId = "main-content";

/** Moves keyboard and screen reader users to the start of the page's content. */
export const focusMainContent = () =>
  document.getElementById(mainContentId)?.focus({ preventScroll: true });

/** The parts of an address shared by links, `location` and `URL`. */
type Address = Pick<URL, "origin" | "pathname" | "hash">;

/** The section a link leads to within the current page, if it does. */
export const linkedSection = (link: Address, current: Address) =>
  link.origin === current.origin &&
  link.pathname === current.pathname &&
  link.hash.length > 1
    ? link.hash.slice(1)
    : undefined;
