import { stegaClean } from "@sanity/client/stega";
import { announcementElementId } from "@/lib/announcement";
import { mainContentId } from "@/lib/mainContent";
import { slugify } from "@/lib/pagePath";
import { readAnchors } from "@/lib/sectionAnchor";

/** The `id` of each heading in some rich text, by the heading's `_key`. */
export type HeadingIds = ReadonlyMap<string, string>;

type Entry = Record<string, unknown>;

const headingStyles: ReadonlySet<unknown> = new Set(["h2", "h3", "h4"]);

/** Ids the page's layout uses itself. */
const layoutIds = [mainContentId, announcementElementId];

const readEntries = (value: unknown): Entry[] =>
  Array.isArray(value)
    ? value.filter(
        (item: unknown): item is Entry =>
          typeof item === "object" && item !== null,
      )
    : [];

const readText = (block: Entry) =>
  readEntries(block.children)
    .map(({ text }) => (typeof text === "string" ? text : ""))
    .join("");

const uniqueId = (id: string, takenIds: ReadonlySet<string>) => {
  if (!takenIds.has(id)) {
    return id;
  }
  let suffix = 2;
  while (takenIds.has(`${id}-${suffix}`)) {
    suffix += 1;
  }
  return `${id}-${suffix}`;
};

/**
 * Names the headings in rich text after their text, so links can go straight to
 * them. Repeated headings are numbered, as are any that match `takenIds`.
 * Headings without Latin letters or numbers use their key instead.
 */
export const assignHeadingIds = (
  content: unknown,
  takenIds: Iterable<string> = [],
): HeadingIds => {
  const taken = new Set([...layoutIds, ...takenIds]);
  const ids = new Map<string, string>();
  for (const block of readEntries(content)) {
    const text = stegaClean(readText(block)).trim();
    if (
      headingStyles.has(stegaClean(block.style)) &&
      typeof block._key === "string" &&
      text
    ) {
      const id = uniqueId(slugify(text) || `heading-${block._key}`, taken);
      taken.add(id);
      ids.set(block._key, id);
    }
  }
  return ids;
};

/**
 * Names the headings in each section's rich text, by the section's `_key`.
 * Sections' own link names come first, wherever they are on the page.
 */
export const assignSectionHeadingIds = (
  sections: unknown,
  takenIds: Iterable<string> = [],
): ReadonlyMap<string, HeadingIds> => {
  const taken = new Set([...takenIds, ...stegaClean(readAnchors(sections))]);
  const idsBySection = new Map<string, HeadingIds>();
  for (const { _key, content } of readEntries(sections)) {
    const ids = assignHeadingIds(content, taken);
    if (typeof _key === "string" && ids.size > 0) {
      idsBySection.set(_key, ids);
      for (const id of ids.values()) {
        taken.add(id);
      }
    }
  }
  return idsBySection;
};

/** Every name a link can use to go to part of a page, post or project. */
export const readLinkNames = ({
  content,
  sections,
}: {
  content?: unknown;
  sections?: unknown;
}): string[] => {
  const anchors = readAnchors(sections);
  const contentIds = [...assignHeadingIds(content, anchors).values()];
  const visibleSections = readEntries(sections).filter(
    ({ isHidden }) => isHidden !== true,
  );
  const sectionIds = [
    ...assignSectionHeadingIds(visibleSections, contentIds).values(),
  ].flatMap((ids) => [...ids.values()]);
  return [...anchors, ...contentIds, ...sectionIds];
};
