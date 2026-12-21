import { LinkIcon } from "@sanity/icons/Link";
import {
  defineField,
  defineType,
  getPublishedId,
  type ValidationContext,
} from "sanity";
import { publicEnv } from "@/lib/env/public";
import { readLinkNames } from "@/lib/headingIds";
import { type LinkType, linkTypes } from "@/lib/link";
import { validateSectionLink } from "@/lib/sectionAnchor";
import { siteConfig } from "@/site.config";

const linkTypeOf = (parent: unknown): unknown =>
  typeof parent === "object" && parent !== null && "type" in parent
    ? parent.type
    : undefined;

/** Shows a field only for one kind of link. */
const onlyFor =
  (type: LinkType) =>
  ({ parent }: { parent?: unknown }) =>
    linkTypeOf(parent) !== type;

/** Requires a field only for one kind of link. */
const requiredFor =
  (type: LinkType, message: string) =>
  (value: unknown, { parent }: ValidationContext) =>
    linkTypeOf(parent) === type && !value ? message : true;

const pageIdOf = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  "page" in parent &&
  typeof parent.page === "object" &&
  parent.page !== null &&
  "_ref" in parent.page
    ? parent.page._ref
    : undefined;

type LinkedContent = Parameters<typeof readLinkNames>[0];

const linkedContentQuery = `*[_id == $pageId][0]{
  content, sections[]{_key, anchor, isHidden, content}
}`;

/** Checks the linked page, including its unpublished changes, for the section or heading. */
const checkSection = async (
  section: string | undefined,
  { parent, document, getClient }: ValidationContext,
) => {
  const pageId = pageIdOf(parent);
  if (!(section && pageId) || linkTypeOf(parent) !== "page") {
    return true;
  }
  const isSamePage = document && getPublishedId(document._id) === pageId;
  const linked = isSamePage
    ? document
    : await getClient({
        apiVersion: publicEnv.apiVersion,
      }).fetch<LinkedContent | null>(
        linkedContentQuery,
        { pageId },
        { perspective: "drafts" },
      );
  return validateSectionLink(
    section,
    readLinkNames({ content: linked?.content, sections: linked?.sections }),
  );
};

const linkTypeTitles: ReadonlyMap<unknown, string> = new Map(
  linkTypes.map(({ title, value }) => [value, title]),
);

export default defineType({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "type",
      title: "Link to",
      type: "string",
      options: { list: [...linkTypes], layout: "radio" },
      initialValue: "page",
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            (value === "blog" && !siteConfig.modules.blog.enabled) ||
            (value === "projects" && !siteConfig.modules.projects.enabled)
              ? "This website doesn't have that section. Choose another link."
              : true,
          ),
    }),
    defineField({
      name: "page",
      title: "Page",
      description:
        "A link to a page that isn't published yet appears once that page is published.",
      type: "reference",
      to: [
        { type: "home" },
        { type: "page" },
        { type: "post" },
        { type: "project" },
      ],
      hidden: onlyFor("page"),
      validation: (rule) =>
        rule.custom(requiredFor("page", "Choose a page to link to.")),
    }),
    defineField({
      name: "section",
      title: "Section",
      description:
        'Optional. To go straight to part of that page, enter the section\'s Link name, e.g. "pricing". For a heading within text, enter what comes after # in its copied link.',
      type: "string",
      hidden: onlyFor("page"),
      validation: (rule) => rule.custom(checkSection).warning(),
    }),
    defineField({
      name: "url",
      title: "Website address",
      description: "The full address, starting with https://",
      type: "url",
      hidden: onlyFor("url"),
      validation: (rule) =>
        rule
          .uri({ scheme: ["http", "https"] })
          .custom(requiredFor("url", "Add the website address to link to.")),
    }),
    defineField({
      name: "openInNewTab",
      title: "Open in a new tab",
      description:
        "Keeps your website open in the visitor's browser behind the other site.",
      type: "boolean",
      initialValue: true,
      hidden: onlyFor("url"),
    }),
    defineField({
      name: "file",
      title: "File",
      description:
        "Choose a file from Files, or create one here. The link keeps working when you replace the file. It appears once the file is published.",
      type: "reference",
      to: [{ type: "sharedFile" }],
      hidden: onlyFor("file"),
      validation: (rule) =>
        rule.custom(requiredFor("file", "Choose a file to link to.")),
    }),
    defineField({
      name: "email",
      title: "Email address",
      description: "Opens the visitor's email app with this address filled in.",
      type: "email",
      hidden: onlyFor("email"),
      validation: (rule) =>
        rule.custom(requiredFor("email", "Add the email address to link to.")),
    }),
    defineField({
      name: "phone",
      title: "Phone number",
      description:
        "Include the country code, e.g. +61 2 1234 5678, so it works for visitors anywhere.",
      type: "string",
      hidden: onlyFor("phone"),
      validation: (rule) =>
        rule.custom(requiredFor("phone", "Add the phone number to link to.")),
    }),
  ],
  preview: {
    select: {
      type: "type",
      pageTitle: "page.title",
      url: "url",
      fileName: "file.title",
      email: "email",
      phone: "phone",
    },
    prepare: ({ type, pageTitle, url, fileName, email, phone }) => ({
      title: pageTitle ?? url ?? fileName ?? email ?? phone ?? "Empty link",
      subtitle: linkTypeTitles.get(type),
    }),
  },
});
