import { readPath } from "@/lib/pagePath";
import { redirectId } from "@/schemas/documents/redirect";

export type PathChange = {
  /** The page's published id. */
  pageId: string;
  from: string;
  to: string;
};

/** The change of address that publishing a page's draft makes, if any. */
export const findPathChange = (
  pageId: string,
  published: unknown,
  draft: unknown,
): PathChange | undefined => {
  const from = readPath(published);
  const to = readPath(draft);
  return from && to && from !== to ? { pageId, from, to } : undefined;
};

/**
 * Redirects each old address to its page, and removes redirects from addresses
 * that pages now use, so moving a page back or swapping two can't make a loop.
 */
export const redirectMutations = (changes: PathChange[]) => {
  const usedPaths = new Set(changes.map(({ to }) => to));
  return [
    ...changes
      .filter(({ from }) => !usedPaths.has(from))
      .map(({ pageId, from }) => ({
        createOrReplace: {
          _id: redirectId(from),
          _type: "redirect",
          from,
          to: {
            _type: "link",
            type: "page",
            page: { _type: "reference", _ref: pageId },
          },
          isPermanent: true,
        },
      })),
    ...changes.map(({ to }) => ({ delete: { id: redirectId(to) } })),
  ];
};
