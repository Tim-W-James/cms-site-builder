import { stegaClean } from "@sanity/client/stega";
import { slugify } from "@/lib/pagePath";

type Tagged = { tags?: readonly string[] | null };

export type Tag = { name: string; slug: string };

const postsPerPage = 12;
const pageNumberPattern = /^[1-9]\d*$/u;

/**
 * A post's tags with their addresses. Tags that only differ in case or
 * punctuation share one, and tags without any Latin letters or numbers have
 * an empty one.
 */
export const toTags = ({ tags }: Tagged): Tag[] =>
  (tags ?? []).map((name) => ({ name, slug: slugify(stegaClean(name)) }));

/** Every tag in use that has an address, alphabetically. */
export const listTags = (posts: Tagged[]): Tag[] => {
  const tagsBySlug = new Map(
    // Reversed so that the newest post's spelling wins
    posts
      .flatMap(toTags)
      .toReversed()
      .map((tag) => [tag.slug, tag]),
  );
  return [...tagsBySlug.values()]
    .filter(({ slug }) => slug !== "")
    .toSorted((a, b) => a.slug.localeCompare(b.slug));
};

export const filterByTag = <Post extends Tagged>(posts: Post[], slug: string) =>
  posts.filter((post) => toTags(post).some((tag) => tag.slug === slug));

export const countPages = (posts: unknown[]) =>
  Math.max(1, Math.ceil(posts.length / postsPerPage));

/** The posts on a page, counting from 1. */
export const postsOnPage = <Post>(posts: Post[], page: number) =>
  posts.slice((page - 1) * postsPerPage, page * postsPerPage);

/** A page number from an address, or `null` if it isn't one. */
export const parsePageNumber = (value: string) =>
  pageNumberPattern.test(value) ? Number(value) : null;
