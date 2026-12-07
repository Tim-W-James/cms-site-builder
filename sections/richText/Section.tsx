import { PortableText } from "next-sanity";
import PortableTextRenderer from "@/components/portableText/PortableTextRenderer";
import type { SectionOf } from "@/lib/sanity/queries";

const RichTextSection = ({
  section,
}: {
  section: SectionOf<"richTextSection">;
}) =>
  section.content ? (
    <section className="site-container py-6">
      {/* flow-root contains floated images so they don't overlap what follows */}
      <div className="prose prose-theme flow-root max-w-none">
        <PortableText
          components={PortableTextRenderer}
          value={section.content}
        />
      </div>
    </section>
  ) : null;
export default RichTextSection;
