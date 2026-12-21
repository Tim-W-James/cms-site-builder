import type { MenuIconName } from "@/lib/menuIcons";
import type {
  AllSanitySchemaTypes,
  Announcement,
  Branding,
  Home,
  Navigation,
  Page,
  Post,
  Project,
  ProjectOrder,
  Redirect,
  Settings,
  SharedFile,
} from "@/sanity.types";

/** Set by Sanity rather than written by hand. */
type ManagedField = "_createdAt" | "_updatedAt" | "_rev" | "_key" | "asset";

/**
 * A generated schema type as written in seed content. Images and files name a
 * local file in `_sanityAsset`, which `sanity datasets import` uploads, and
 * array items only need a `_key` when something refers to it.
 */
export type Seed<T> = T extends readonly (infer Item)[]
  ? Seed<Item>[]
  : T extends object
    ? {
        [Field in keyof T as Exclude<Field, ManagedField>]: Seed<T[Field]>;
      } & ("asset" extends keyof T ? { _sanityAsset: string } : unknown) &
        ("_key" extends keyof T ? { _key?: string } : unknown)
    : T;

type NamedType = Extract<AllSanitySchemaTypes, { _type: string }>;

/** A seed value by its schema type name, e.g. `heroSection`. */
export type SeedOf<Name extends NamedType["_type"]> = Seed<
  Extract<NamedType, { _type: Name }>
>;

export type SeedDocument = Seed<
  | Announcement
  | Branding
  | Home
  | Navigation
  | Page
  | Post
  | Project
  | ProjectOrder
  | Redirect
  | Settings
  | SharedFile
>;

export type SeedSection = NonNullable<Seed<Home>["sections"]>[number];
export type SeedRichText = NonNullable<Seed<Post>["content"]>;

type SeedLink = SeedOf<"link">;

/** Ids of the documents that others link to. Singletons use their type name. */
export const seedIds = {
  about: "seed-page-about",
  commissions: "seed-page-commissions",
  prints: "seed-page-prints",
  events: "seed-page-events",
  contact: "seed-page-contact",
  privacy: "seed-page-privacy",
  commissionGuide: "seed-file-commission-guide",
  harbour: "seed-project-harbour-stories",
  nightWalks: "seed-project-night-walks",
  herbarium: "seed-project-island-herbarium",
  rooftops: "seed-project-rooftops",
  lighthouse: "seed-project-keepers-log",
  wren: "seed-project-blue-wren-mural",
  sketchbook: "seed-post-keeping-a-sketchbook",
} as const;

export const imageAsset = (name: string) =>
  `image@${new URL(`./images/${name}.png`, import.meta.url).href}`;

export const fileAsset = (name: string) =>
  `file@${new URL(`./files/${name}`, import.meta.url).href}`;

export const image = (name: string, alt: string): SeedOf<"imageWithAlt"> => ({
  _type: "imageWithAlt",
  _sanityAsset: imageAsset(name),
  alt,
});

export const slug = (current: string): SeedOf<"slug"> => ({
  _type: "slug",
  current,
});

/** A link to a page, post or project, or to one of its sections. */
export const pageLink = (id: string, section?: string): SeedLink => ({
  _type: "link",
  type: "page",
  page: { _type: "reference", _ref: id },
  ...(section ? { section } : {}),
});

export const indexLink = (type: "blog" | "projects"): SeedLink => ({
  _type: "link",
  type,
});

export const fileLink = (id: string): SeedLink => ({
  _type: "link",
  type: "file",
  file: { _type: "reference", _ref: id },
});

export const webLink = (url: string): SeedLink => ({
  _type: "link",
  type: "url",
  url,
  openInNewTab: true,
});

export const button = (
  label: string,
  link: SeedLink,
  variant: "solid" | "outline" = "solid",
): SeedOf<"button"> => ({ _type: "button", label, link, variant });

export const style = (
  background: "default" | "muted" | "primary",
  width: "narrow" | "normal" | "wide",
): SeedOf<"sectionStyle"> => ({ _type: "sectionStyle", background, width });

/** Plain text, or text that's bold, italic or a link. */
type TextPart =
  | string
  | { text: string; mark: "strong" | "em" }
  | { text: string; link: SeedLink };

const toBlock = (parts: TextPart[]) => ({
  _type: "block" as const,
  children: parts.map((part, index) => ({
    _type: "span" as const,
    ...(typeof part === "string"
      ? { text: part, marks: [] }
      : {
          text: part.text,
          marks: ["link" in part ? `link-${index}` : part.mark],
        }),
  })),
  markDefs: parts.flatMap((part, index) =>
    typeof part !== "string" && "link" in part
      ? [{ ...part.link, _key: `link-${index}` }]
      : [],
  ),
});

export const paragraph = (...parts: TextPart[]) => ({
  ...toBlock(parts),
  style: "normal" as const,
});

type RichTextPart =
  | TextPart
  | { text: string; mark: "strike-through" | "code" }
  | { text: string; tooltip: string }
  | { icon: MenuIconName; tooltip?: string; link?: SeedLink };

const toRichChild = (part: RichTextPart, index: number) => {
  if (typeof part === "string") {
    return { _type: "span" as const, text: part, marks: [] };
  }
  if ("icon" in part) {
    return { _type: "inlineIcon" as const, ...part };
  }
  return {
    _type: "span" as const,
    text: part.text,
    marks: ["mark" in part ? part.mark : `mark-${index}`],
  };
};

type RichMarkDef =
  | (SeedLink & { _key: string })
  | { _type: "tooltip"; _key: string; text: string };

const toRichMarkDefs = (part: RichTextPart, index: number): RichMarkDef[] => {
  if (typeof part === "string" || "icon" in part) {
    return [];
  }
  const _key = `mark-${index}`;
  if ("link" in part) {
    return [{ ...part.link, _key }];
  }
  return "tooltip" in part
    ? [{ _type: "tooltip", _key, text: part.tooltip }]
    : [];
};

/** A paragraph with the formatting that only full rich text offers. */
export const richParagraph = (...parts: RichTextPart[]) => ({
  _type: "block" as const,
  children: parts.map(toRichChild),
  markDefs: parts.flatMap(toRichMarkDefs),
  style: "normal" as const,
});

/** Paragraphs of plain text. */
export const paragraphs = (...texts: string[]) =>
  texts.map((text) => paragraph(text));

export const heading = (style: "h2" | "h3" | "h4", text: string) => ({
  ...toBlock([text]),
  style,
});

export const quote = (text: string) => ({
  ...toBlock([text]),
  style: "blockquote" as const,
});

export const list = (listItem: "bullet" | "number", ...texts: string[]) =>
  texts.map((text) => ({ ...paragraph(text), listItem, level: 1 }));
