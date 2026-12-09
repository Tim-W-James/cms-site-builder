import { stegaClean } from "@sanity/client/stega";
import { blogIndexHref, documentHref, projectsIndexHref } from "@/lib/routes";
import { resolveFileAsset } from "@/lib/sanity/fileUrl";

/** What a `link` can point to, in the order editors see the options. */
export const linkTypes = [
  { title: "A page on this website", value: "page" },
  { title: "Another website", value: "url" },
  { title: "A file", value: "file" },
  { title: "An email address", value: "email" },
  { title: "A phone number", value: "phone" },
  { title: "Your blog's main page", value: "blog" },
  { title: "Your portfolio's main page", value: "projects" },
] as const;

export type LinkType = (typeof linkTypes)[number]["value"];

/** A `link` object as projected by `linkFields` in the GROQ queries. */
export type LinkValue = {
  type?: string | null;
  page?: { _type: string; path?: string | null } | null;
  url?: string | null;
  email?: string | null;
  phone?: string | null;
  file?: { asset?: { _ref: string } | null } | null;
  openInNewTab?: boolean | null;
};

export type LinkTarget =
  | { kind: "internal"; href: string }
  | { kind: "external"; href: string; openInNewTab: boolean };

const phoneSeparators = /[\s().-]/gu;

const external = (href: string, openInNewTab = false): LinkTarget => ({
  kind: "external",
  href,
  openInNewTab,
});

/**
 * Resolves a link to where it points, or `null` when it's incomplete, e.g. a
 * page link whose page has no path yet.
 */
export const resolveLink = (
  link: LinkValue | null | undefined,
): LinkTarget | null => {
  if (!link) {
    return null;
  }

  const { type, page, url, email, phone, file, openInNewTab } =
    stegaClean(link);
  switch (type) {
    case "page": {
      const href = page ? documentHref(page._type, page.path) : undefined;
      return href ? { kind: "internal", href } : null;
    }
    case "blog":
      return { kind: "internal", href: blogIndexHref };
    case "projects":
      return { kind: "internal", href: projectsIndexHref };
    case "url":
      return url ? external(url, openInNewTab ?? false) : null;
    case "email":
      return email ? external(`mailto:${email}`) : null;
    case "phone":
      return phone
        ? external(`tel:${phone.replace(phoneSeparators, "")}`)
        : null;
    case "file":
      return file?.asset?._ref
        ? external(resolveFileAsset(file.asset._ref).url)
        : null;
    default:
      return null;
  }
};
