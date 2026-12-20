const postsPerPage = 12;
const pageNumberPattern = /^[1-9]\d*$/u;

export const countPages = (posts: unknown[]) =>
  Math.max(1, Math.ceil(posts.length / postsPerPage));

/** The posts on a page, counting from 1. */
export const postsOnPage = <Post>(posts: Post[], page: number) =>
  posts.slice((page - 1) * postsPerPage, page * postsPerPage);

/** A page number from an address, or `null` if it isn't one. */
export const parsePageNumber = (value: string) =>
  pageNumberPattern.test(value) ? Number(value) : null;
