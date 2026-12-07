import { defineQuery, type StegaCleaned } from "next-sanity";
import {
  type FetchOptions,
  sanityFetchClean,
  sanityFetchContent,
} from "@/lib/sanity/live";

/** Projects a `link` object into the shape `resolveLink` expects. */
const linkFields = `
  type, url, email, phone, file, openInNewTab,
  "page": page->{_type, title, "path": path.current}
`;

const richTextFields = `
  ...,
  _type == "block" => {
    ...,
    markDefs[]{..., _type == "link" => {${linkFields}}}
  }
`;

const sectionsFields = `
  ...,
  _type == "richTextSection" => {content[]{${richTextFields}}}
`;

const seoFields = "seo{title, description, image, noIndex}";

const settingsQuery = defineQuery(`
*[_type == "settings"][0]{
  title, description, logo, footerText, email, phone, shareImage,
  socialLinks[]{_key, platform, url}
}
`);

const pageQuery = defineQuery(`
*[_type == "page" && path.current == $path][0]{
  title,
  sections[]{${sectionsFields}}
}
`);

const homeQuery = defineQuery(`
*[_type == "home"][0]{
  title,
  sections[]{${sectionsFields}}
}
`);

const pageMetaQuery = defineQuery(`
*[_type == "page" && path.current == $path][0]{title, ${seoFields}}
`);

const homeMetaQuery = defineQuery(`*[_type == "home"][0]{${seoFields}}`);

const navigationQuery = defineQuery(`
*[_type == "navigation"][0]{
  "items": items[]{
    _key,
    _type,
    _type == "navLink" => {
      "label": coalesce(label, link.page->title),
      link{${linkFields}}
    },
    _type == "navGroup" => {
      label,
      "links": links[]{
        _key,
        "label": coalesce(label, link.page->title),
        link{${linkFields}}
      }
    }
  }
}
`);

const sitemapQuery = defineQuery(`
{
  "home": *[_type == "home"][0]{_updatedAt},
  "pages": *[_type == "page" && defined(path.current) && seo.noIndex != true]{
    "path": path.current,
    _updatedAt
  }
}
`);

const pagePathsQuery = defineQuery(`
*[_type == "page" && defined(path.current)].path.current
`);

export const fetchSettings = async (
  perspective: FetchOptions["perspective"] = "published",
) =>
  (await sanityFetchClean({ query: settingsQuery, perspective })) ?? {
    title: null,
    description: null,
    logo: null,
    footerText: null,
    email: null,
    phone: null,
    shareImage: null,
    socialLinks: null,
  };

/** Fetches a page by path, or the home page when `path` is omitted. */
export const fetchPage = async (
  path: string | undefined,
  options: FetchOptions,
) =>
  path === undefined
    ? sanityFetchContent({ query: homeQuery, ...options })
    : sanityFetchContent({ query: pageQuery, params: { path }, ...options });

export const fetchPageMeta = (path: string) =>
  sanityFetchClean({ query: pageMetaQuery, params: { path } });

export const fetchHomeMeta = () => sanityFetchClean({ query: homeMetaQuery });

export const fetchNavigation = async (
  perspective: FetchOptions["perspective"],
) =>
  (await sanityFetchClean({ query: navigationQuery, perspective })) ?? {
    items: null,
  };

export const fetchSitemapEntries = () =>
  sanityFetchClean({ query: sitemapQuery });

export const fetchPagePaths = () => sanityFetchClean({ query: pagePathsQuery });

export type Settings = Awaited<ReturnType<typeof fetchSettings>>;
export type PageMeta = NonNullable<Awaited<ReturnType<typeof fetchPageMeta>>>;
export type Seo = PageMeta["seo"];
export type PageData = NonNullable<Awaited<ReturnType<typeof fetchPage>>>;
export type Navigation = Awaited<ReturnType<typeof fetchNavigation>>;

/** A section of a page, as fetched (stega-encoded in Draft Mode). */
export type Section = NonNullable<PageData["sections"]>[number];

/** A section of a given type. */
export type SectionOf<T extends Section["_type"]> = Extract<
  Section,
  { _type: T }
>;

/** Portable Text content of a rich text section. */
export type RichTextValue = NonNullable<
  SectionOf<"richTextSection">["content"]
>;

/** Covers both published (clean) and stega-encoded draft values. */
type RichTextItem = StegaCleaned<RichTextValue>[number] | RichTextValue[number];
type RichTextBlock = Extract<RichTextItem, { _type: "block" }>;

/**
 * A custom block type embedded in rich text, either clean or stega-encoded.
 * Pass values used for logic, such as enums, URLs and file names, through
 * `stegaClean` first.
 */
export type RichTextType<T extends RichTextItem["_type"]> = Extract<
  RichTextItem,
  { _type: T }
>;

/** An annotation (mark definition) used in rich text. */
export type RichTextMark<T extends string> = Extract<
  NonNullable<RichTextBlock["markDefs"]>[number],
  { _type: T }
>;
