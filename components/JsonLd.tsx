import { serialiseJsonLd } from "@/lib/jsonLd";

/** Structured data for search engines, as recommended by the Next.js docs. */
const JsonLd = ({ data }: { data: unknown }) => (
  <script
    // biome-ignore lint/security/noDangerouslySetInnerHtml: serialiseJsonLd escapes `<`, so content can't break out of the script element
    dangerouslySetInnerHTML={{ __html: serialiseJsonLd(data) }}
    type="application/ld+json"
  />
);
export default JsonLd;
