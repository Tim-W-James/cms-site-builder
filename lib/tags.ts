import { stegaClean } from "@sanity/client/stega";
import { slugify } from "@/lib/pagePath";

type Tagged = { tags?: readonly string[] | null };

export type Tag = { name: string; slug: string };

/**
 * A post or project's tags with their addresses. Tags that only differ in case
 * or punctuation share one, and tags without any Latin letters or numbers have
 * an empty one.
 */
export const toTags = ({ tags }: Tagged): Tag[] =>
  (tags ?? []).map((name) => ({ name, slug: slugify(stegaClean(name)) }));

/** Every tag in use that has an address, alphabetically. */
export const listTags = (items: Tagged[]): Tag[] => {
  const tagsBySlug = new Map(
    // Reversed so that the first item's spelling wins
    items
      .flatMap(toTags)
      .toReversed()
      .map((tag) => [tag.slug, tag]),
  );
  return [...tagsBySlug.values()]
    .filter(({ slug }) => slug !== "")
    .toSorted((a, b) => a.slug.localeCompare(b.slug));
};

export const filterByTag = <Item extends Tagged>(items: Item[], slug: string) =>
  items.filter((item) => toTags(item).some((tag) => tag.slug === slug));
