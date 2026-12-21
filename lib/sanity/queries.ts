import { defineQuery, type StegaCleaned } from "next-sanity";
import { clientSectionFields } from "@/client/sections/queries";
import {
  type FetchOptions,
  sanityFetchClean,
  sanityFetchContent,
} from "@/lib/sanity/live";

/** Projects a `link` object into the shape `resolveLink` expects. */
const linkFields = `
  type, section, url, email, phone, openInNewTab,
  "page": page->{_type, title, "path": path.current},
  "fileName": file->name.current
`;

const navLinkFields = `
  _key, icon, "label": coalesce(label, link.page->title), link{${linkFields}}
`;

const richTextFields = `
  ...,
  _type == "block" => {
    ...,
    markDefs[]{..., _type == "link" => {${linkFields}}},
    children[]{..., _type == "inlineIcon" => {link{${linkFields}}}}
  }
`;

const buttonFields = `..., link{${linkFields}}`;

/** A blog post or project as shown in lists; fields the other type has are null. */
const listItemFields = `
  _id, _type, title, "path": path.current, publishedAt, when,
  "summary": coalesce(summary, excerpt), coverImage, tags
`;

const latestPosts = `*[_type == "post" && defined(path.current)] | order(publishedAt desc)`;

const firstProjects = `*[_type == "projectOrder"][0].projects`;

/**
 * Projects the editor chose to show first, in their order, then the rest
 * newest first. The brackets around `[]->` make the filter apply to the list
 * rather than to each project.
 */
const orderedProjects = `[
  ...coalesce((${firstProjects}[]->)[defined(path.current)], []),
  ...*[
    _type == "project" &&
    defined(path.current) &&
    !(_id in coalesce(${firstProjects}[]._ref, []))
  ] | order(_createdAt desc)
]`;

const contactFields = `
  email, emailPlacement, phone, phonePlacement,
  address{street, city, state, postcode, country}, addressPlacement,
  openingHours[]{_key, days, opens, closes},
  socialLinks[]{_key, platform, label, url, placement}
`;

/** Dereferences links in every section type; other fields pass through. */
const sectionsFields = `
  ...,
  _type == "heroSection" => {
    buttons[]{${buttonFields}},
    "videoUrl": video.asset->url
  },
  _type == "richTextSection" => {content[]{${richTextFields}}},
  _type == "imageTextSection" => {
    text[]{${richTextFields}},
    buttons[]{${buttonFields}}
  },
  _type == "cardGridSection" => {
    intro[]{${richTextFields}},
    cards[]{..., text[]{${richTextFields}}, link{${linkFields}}},
    "items": select(
      source == "posts" => ${latestPosts}[0...12]{${listItemFields}},
      source == "projects" => ${orderedProjects}[0...12]{${listItemFields}},
      source == "chosen" => coalesce(
        (chosen[]->)[defined(path.current)]{${listItemFields}},
        []
      )
    )
  },
  _type == "callToActionSection" => {
    text[]{${richTextFields}},
    buttons[]{${buttonFields}}
  },
  _type == "embedSection" => {intro[]{${richTextFields}}},
  _type == "gallerySection" => {intro[]{${richTextFields}}},
  _type == "pricingSection" => {
    intro[]{${richTextFields}},
    plans[]{..., buttons[]{${buttonFields}}}
  },
  _type == "priceListSection" => {intro[]{${richTextFields}}},
  _type == "faqSection" => {
    intro[]{${richTextFields}},
    items[]{..., answer[]{${richTextFields}}}
  },
  _type == "timelineSection" => {
    intro[]{${richTextFields}},
    entries[]{..., description[]{${richTextFields}}}
  },
  _type == "creditsSection" => {intro[]{${richTextFields}}},
  _type == "eventsSection" => {
    intro[]{${richTextFields}},
    events[]{..., buttons[]{${buttonFields}}}
  },
  _type == "peopleSection" => {
    intro[]{${richTextFields}},
    people[]{..., bio[]{${richTextFields}}}
  },
  _type == "contactSection" => {
    intro[]{${richTextFields}},
    "contact": *[_type == "settings"][0]{${contactFields}}
  },
  ${clientSectionFields}
`;

const seoFields = "seo{title, description, image, noIndex}";

const settingsQuery = defineQuery(`
*[_type == "settings"][0]{
  title, description, footerText, shareImage, language,
  ${contactFields},
  "footerLinks": footerLinks[]{${navLinkFields}},
  ownerType, ownerName, googleSiteVerification,
  isFooterHidden, isFooterSticky
}
`);

const brandingQuery = defineQuery(`
*[_type == "branding"][0]{logo, favicon, theme}
`);

const pageQuery = defineQuery(`
*[_type == "page" && path.current == $path][0]{
  title, headingLayout, isFullWidth,
  sections[isHidden != true]{${sectionsFields}}
}
`);

const homeQuery = defineQuery(`
*[_type == "home"][0]{
  title, headingLayout, isFullWidth,
  sections[isHidden != true]{${sectionsFields}}
}
`);

const pageMetaQuery = defineQuery(`
*[_type == "page" && path.current == $path][0]{title, ${seoFields}}
`);

const homeMetaQuery = defineQuery(`*[_type == "home"][0]{${seoFields}}`);

const navigationQuery = defineQuery(`
*[_type == "navigation"][0]{
  layout, isFullWidth, isOverBanner, smallScreenLayout, isSticky, isHidden,
  "topLinks": topLinks[]{${navLinkFields}},
  "items": items[]{
    _key,
    _type,
    _type == "navLink" => {${navLinkFields}, isButton, isOnRight},
    _type == "navGroup" => {
      label,
      icon,
      "links": links[]{${navLinkFields}}
    }
  }
}
`);

const announcementQuery = defineQuery(`
*[_type == "announcement"][0]{
  _updatedAt, isEnabled, message, startsAt, endsAt, isDismissible, background,
  "links": links[]{${navLinkFields}}
}
`);

const sitemapQuery = defineQuery(`
{
  "home": *[_type == "home"][0]{_updatedAt},
  "documents": *[
    _type in ["page", "post", "project"] &&
    defined(path.current) &&
    seo.noIndex != true
  ]{_type, "path": path.current, _updatedAt}
}
`);

const postsQuery = defineQuery(`${latestPosts}{${listItemFields}}`);

const postQuery = defineQuery(`
*[_type == "post" && path.current == $path][0]{
  title, publishedAt, excerpt, coverImage, tags, hasHeadingLinks,
  content[]{${richTextFields}}
}
`);

const postMetaQuery = defineQuery(`
*[_type == "post" && path.current == $path][0]{
  title, excerpt, publishedAt, _updatedAt, coverImage, ${seoFields}
}
`);

const postPathsQuery = defineQuery(`
*[_type == "post" && defined(path.current)].path.current
`);

const projectsQuery = defineQuery(`${orderedProjects}{${listItemFields}}`);

const portfolioOptionsQuery = defineQuery(`
*[_type == "projectOrder"][0]{imageShape, isFullWidth}
`);

const projectQuery = defineQuery(`
*[_type == "project" && path.current == $path][0]{
  title, summary, coverImage, when, client, tags, hasHeadingLinks,
  link{${linkFields}},
  content[]{${richTextFields}},
  details[]{_key, label, value},
  sections[isHidden != true]{${sectionsFields}}
}
`);

const projectMetaQuery = defineQuery(`
*[_type == "project" && path.current == $path][0]{
  title, summary, coverImage, ${seoFields}
}
`);

const projectPathsQuery = defineQuery(`
*[_type == "project" && defined(path.current)].path.current
`);

const redirectQuery = defineQuery(`
*[_type == "redirect" && from == $path][0]{isPermanent, to{${linkFields}}}
`);

const sharedFileQuery = defineQuery(`
*[_type == "sharedFile" && name.current == $name][0].file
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
    footerText: null,
    footerLinks: null,
    email: null,
    emailPlacement: null,
    phone: null,
    phonePlacement: null,
    address: null,
    addressPlacement: null,
    openingHours: null,
    shareImage: null,
    language: null,
    socialLinks: null,
    ownerType: null,
    ownerName: null,
    googleSiteVerification: null,
    isFooterHidden: null,
    isFooterSticky: null,
  };

export const fetchBranding = async (
  perspective: FetchOptions["perspective"] = "published",
) =>
  (await sanityFetchClean({ query: brandingQuery, perspective })) ?? {
    logo: null,
    favicon: null,
    theme: null,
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
    layout: null,
    isFullWidth: null,
    isOverBanner: null,
    isSticky: null,
    smallScreenLayout: null,
    isHidden: null,
    topLinks: null,
  };

export const fetchAnnouncement = (perspective: FetchOptions["perspective"]) =>
  sanityFetchClean({ query: announcementQuery, perspective });

export const fetchSitemapEntries = () =>
  sanityFetchClean({ query: sitemapQuery });

export const fetchRedirect = (path: string) =>
  sanityFetchClean({ query: redirectQuery, params: { path } });

export const fetchSharedFile = (name: string) =>
  sanityFetchClean({ query: sharedFileQuery, params: { name } });

export const fetchPosts = (options: FetchOptions) =>
  sanityFetchContent({ query: postsQuery, ...options });

export const fetchPost = (path: string, options: FetchOptions) =>
  sanityFetchContent({ query: postQuery, params: { path }, ...options });

export const fetchPostMeta = (path: string) =>
  sanityFetchClean({ query: postMetaQuery, params: { path } });

export const fetchPostPaths = () => sanityFetchClean({ query: postPathsQuery });

export const fetchProjects = (options: FetchOptions) =>
  sanityFetchContent({ query: projectsQuery, ...options });

/** How the portfolio's main page and categories look. */
export const fetchPortfolioOptions = (
  perspective: FetchOptions["perspective"],
) => sanityFetchClean({ query: portfolioOptionsQuery, perspective });

export const fetchProject = (path: string, options: FetchOptions) =>
  sanityFetchContent({ query: projectQuery, params: { path }, ...options });

export const fetchProjectMeta = (path: string) =>
  sanityFetchClean({ query: projectMetaQuery, params: { path } });

export const fetchProjectPaths = () =>
  sanityFetchClean({ query: projectPathsQuery });

export const fetchPagePaths = () => sanityFetchClean({ query: pagePathsQuery });

export type Settings = Awaited<ReturnType<typeof fetchSettings>>;
export type Branding = Awaited<ReturnType<typeof fetchBranding>>;
export type PageMeta = NonNullable<Awaited<ReturnType<typeof fetchPageMeta>>>;
export type Seo = PageMeta["seo"];
export type PageData = NonNullable<Awaited<ReturnType<typeof fetchPage>>>;
export type Navigation = Awaited<ReturnType<typeof fetchNavigation>>;
export type AnnouncementData = NonNullable<
  Awaited<ReturnType<typeof fetchAnnouncement>>
>;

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

/** An object within a line of rich text. */
export type RichTextInline<T extends string> = Extract<
  NonNullable<RichTextBlock["children"]>[number],
  { _type: T }
>;

/** An annotation (mark definition) used in rich text. */
export type RichTextMark<T extends string> = Extract<
  NonNullable<RichTextBlock["markDefs"]>[number],
  { _type: T }
>;
