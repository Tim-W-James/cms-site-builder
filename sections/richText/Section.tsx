import Prose from "@/components/portableText/Prose";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const RichTextSection = ({
  section,
  headingIds,
}: SectionProps<"richTextSection">) =>
  section.content ? (
    <SectionShell style={section.style}>
      <Prose
        hasHeadingLinks={section.hasHeadingLinks}
        headingIds={headingIds}
        value={section.content}
      />
    </SectionShell>
  ) : null;
export default RichTextSection;
