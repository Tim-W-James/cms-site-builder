import ButtonGroup from "@/components/ButtonGroup";
import Prose from "@/components/portableText/Prose";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const CallToActionSection = ({
  section,
}: SectionProps<"callToActionSection">) => (
  <SectionShell className="py-6 text-center" style={section.style}>
    <h2 className="text-balance font-bold text-3xl">{section.heading}</h2>
    <Prose className="mx-auto mt-4" value={section.text} />
    <ButtonGroup buttons={section.buttons} className="mt-8 justify-center" />
  </SectionShell>
);
export default CallToActionSection;
