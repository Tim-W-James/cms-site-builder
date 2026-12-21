import ButtonGroup from "@/components/ButtonGroup";
import EditableHeading from "@/components/EditableHeading";
import Prose from "@/components/portableText/Prose";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const CallToActionSection = ({
  section,
}: SectionProps<"callToActionSection">) => (
  <SectionShell className="py-6" isCentered style={section.style}>
    <EditableHeading
      as="h2"
      className="type-heading text-balance"
      linkId={headingLinkId(section)}
      text={section.heading}
    />
    <Prose className="mx-auto mt-4" value={section.text} />
    <ButtonGroup buttons={section.buttons} className="mt-8 justify-center" />
  </SectionShell>
);
export default CallToActionSection;
