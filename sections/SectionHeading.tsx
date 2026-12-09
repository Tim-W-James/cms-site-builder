import Prose from "@/components/portableText/Prose";
import type { RichTextValue } from "@/lib/sanity/queries";

/** A section's optional heading and introduction. */
const SectionHeading = ({
  heading,
  intro,
  className = "",
}: {
  heading?: string | null;
  intro?: RichTextValue | null;
  className?: string;
}) =>
  heading || intro?.length ? (
    <div className={`mb-8 ${className}`}>
      {heading ? <h2 className="font-bold text-3xl">{heading}</h2> : null}
      <Prose className="mt-3" value={intro} />
    </div>
  ) : null;
export default SectionHeading;
