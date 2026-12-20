import { type Address, formatAddress } from "@/lib/address";
import { completeOpeningHours, type OpeningHours } from "@/lib/openingHours";

const ownerSchemaTypes = {
  person: "Person",
  organization: "Organization",
  localBusiness: "LocalBusiness",
} as const;

export type SiteOwner = {
  type: keyof typeof ownerSchemaTypes;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: Address | null;
  /** Local businesses only. */
  openingHours?: OpeningHours[] | null;
  /** Organisations and local businesses only. */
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

const postalAddress = (address: Address | null | undefined) =>
  address && formatAddress(address)
    ? withoutEmpty({
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.city,
        addressRegion: address.state,
        postalCode: address.postcode,
        addressCountry: address.country,
      })
    : undefined;

const openingHoursSpecification = (
  openingHours: OpeningHours[] | null | undefined,
) =>
  completeOpeningHours(openingHours).map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days,
    opens,
    closes,
  }));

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
        "@type": ownerSchemaTypes[owner.type],
        "@id": ownerId,
        name: owner.name,
        url: `${siteUrl}/`,
        email: owner.email,
        telephone: owner.phone,
        address: postalAddress(owner.address),
        // Only places have opening hours in schema.org
        openingHoursSpecification:
          owner.type === "localBusiness"
            ? openingHoursSpecification(owner.openingHours)
            : undefined,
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
