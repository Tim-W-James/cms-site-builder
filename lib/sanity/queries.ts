import { defineQuery, type StegaCleaned } from "next-sanity";
import {
  type FetchOptions,
  sanityFetchClean,
  sanityFetchContent,
} from "@/lib/sanity/live";

const settingsQuery = defineQuery(
  `*[_type == "settings"][0]{title, description}`,
);

const pageQuery = defineQuery(`
*[_type == "pages" && metadata.path.current == $path][0]{
  metadata{title, description, "path": path.current},
  content
}
`);

const indexQuery = defineQuery(`*[_type == "index"][0]{content}`);

const pageMetaQuery = defineQuery(`
*[_type == "pages" && metadata.path.current == $path][0].metadata{title, description}
`);

const routesQuery = defineQuery(`
*[_type == "navigation"][0]{
  "items": items[]{
    _key,
    title,
    "routes": routes[]{
      _key,
      title,
      "path": page->metadata.path.current
    }
  }
}
`);

const pagePathsQuery = defineQuery(`
*[_type == "pages" && defined(metadata.path.current)]{
  "path": metadata.path.current,
  _updatedAt
}
`);

type CleanBody = StegaCleaned<PageBody>;
type BodyBlock = Extract<CleanBody[number], { _type: "block" }>;

export const fetchSettings = async () =>
  (await sanityFetchClean({ query: settingsQuery })) ?? {
    title: null,
    description: null,
  };

/** Fetches a page by path, or the home page when `path` is omitted. */
export const fetchPage = async (
  path: string | undefined,
  options: FetchOptions,
) =>
  path === undefined
    ? sanityFetchContent({ query: indexQuery, ...options })
    : sanityFetchContent({ query: pageQuery, params: { path }, ...options });

export const fetchPageMeta = (path: string) =>
  sanityFetchClean({ query: pageMetaQuery, params: { path } });

export const fetchRoutes = async (perspective: FetchOptions["perspective"]) =>
  (await sanityFetchClean({ query: routesQuery, perspective })) ?? {
    items: null,
  };

export const fetchPagePaths = () => sanityFetchClean({ query: pagePathsQuery });

export type Settings = Awaited<ReturnType<typeof fetchSettings>>;
export type PageMeta = NonNullable<Awaited<ReturnType<typeof fetchPageMeta>>>;
export type PageData = NonNullable<Awaited<ReturnType<typeof fetchPage>>>;
export type Routes = Awaited<ReturnType<typeof fetchRoutes>>;

/** Portable Text body of a page, as returned by `fetchPage`. */
export type PageBody = NonNullable<NonNullable<PageData["content"]>["body"]>;

/**
 * A custom block type embedded in a page body. Typed without stega branding,
 * so components accept both published and stega-encoded draft values.
 */
export type BodyType<T extends CleanBody[number]["_type"]> = Extract<
  CleanBody[number],
  { _type: T }
>;

/** An annotation (mark definition) used in a page body. */
export type BodyMark<T extends string> = Extract<
  NonNullable<BodyBlock["markDefs"]>[number],
  { _type: T }
>;
