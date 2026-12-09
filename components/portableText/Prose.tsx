import { PortableText } from "next-sanity";
import PortableTextRenderer from "@/components/portableText/PortableTextRenderer";
import type { RichTextValue } from "@/lib/sanity/queries";

/** Portable Text (`simpleText` or `richText`) styled as prose. */
const Prose = ({
  value,
  className = "",
}: {
  value: RichTextValue | null | undefined;
  className?: string;
}) =>
  value && value.length > 0 ? (
    // flow-root contains floated images so they don't overlap what follows
    <div className={`prose prose-theme flow-root max-w-none ${className}`}>
      <PortableText components={PortableTextRenderer} value={value} />
    </div>
  ) : null;
export default Prose;
