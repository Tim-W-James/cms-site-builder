export type SiteOwner = {
  type: "person" | "organization";
  name: string;
  email?: string | null;
  phone?: string | null;
  /** Organisations only. */
  logoUrl?: string;
  profileUrls: string[];
};

const withoutEmpty = (value: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(value).filter(
      ([, entry]) =>
        entry !== undefined &&
        entry !== null &&
        entry !== "" &&
        !(Array.isArray(entry) && entry.length === 0),
    ),
  );

/**
 * Structured data for the home page: the website and the person or
 * organisation behind it, linked to their social profiles.
 */
export const homeJsonLd = ({
  siteUrl,
  siteName,
  description,
  owner,
}: {
  siteUrl: string;
  siteName: string;
  description?: string | null;
  owner: SiteOwner;
}) => {
  const ownerId = `${siteUrl}/#owner`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      withoutEmpty({
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: siteName,
        description,
        publisher: { "@id": ownerId },
      }),
      withoutEmpty({
        "@type": owner.type === "person" ? "Person" : "Organization",
        "@id": ownerId,
        name: owner.name,
        url: `${siteUrl}/`,
        email: owner.email,
        telephone: owner.phone,
        logo: owner.logoUrl,
        sameAs: owner.profileUrls,
      }),
    ],
  };
};

/**
 * Breadcrumbs from the home page down to the current page. Each crumb's
 * `path` has no leading slash; the home page is implied.
 */
export const breadcrumbJsonLd = ({
  siteUrl,
  siteName,
  crumbs,
}: {
  siteUrl: string;
  siteName: string;
  crumbs: { name: string; path: string }[];
}) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: siteName, path: "" }, ...crumbs].map(
    ({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}/${path}`,
    }),
  ),
});

/** Structured data for a blog post. */
export const blogPostingJsonLd = ({
  siteUrl,
  path,
  title,
  description,
  publishedAt,
  modifiedAt,
  imageUrl,
}: {
  siteUrl: string;
  path: string;
  title: string;
  description?: string | null;
  publishedAt?: string | null;
  modifiedAt?: string | null;
  imageUrl?: string;
}) =>
  withoutEmpty({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: `${siteUrl}/${path}`,
    datePublished: publishedAt,
    dateModified: modifiedAt,
    image: imageUrl,
    author: { "@id": `${siteUrl}/#owner` },
  });

/**
 * Serialises structured data for a `<script type="application/ld+json">`,
 * escaping `<` so content can't close the script element.
 */
export const serialiseJsonLd = (data: unknown) =>
  JSON.stringify(data).replaceAll("<", "\\u003c");
