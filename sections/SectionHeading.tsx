import EditableHeading from "@/components/EditableHeading";
import Prose from "@/components/portableText/Prose";
import type { RichTextValue } from "@/lib/sanity/queries";

/** A section's optional heading and introduction. */
const SectionHeading = ({
  heading,
  intro,
  linkId,
  className = "",
}: {
  heading?: string | null;
  intro?: RichTextValue | null;
  /** See `headingLinkId`. */
  linkId?: string;
  className?: string;
}) =>
  heading || intro?.length ? (
    <div className={`mb-8 ${className}`}>
      {heading ? (
        <EditableHeading
          as="h2"
          className="type-heading"
          linkId={linkId}
          text={heading}
        />
      ) : null}
      <Prose className="mt-3" value={intro} />
    </div>
  ) : null;
export default SectionHeading;
