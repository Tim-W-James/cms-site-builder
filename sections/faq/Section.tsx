import Prose from "@/components/portableText/Prose";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const FaqSection = ({ section }: SectionProps<"faqSection">) => (
  <SectionShell style={section.style}>
    <SectionHeading
      heading={section.heading}
      intro={section.intro}
      linkId={headingLinkId(section)}
    />
    <div className="divide-y border-y">
      {section.items?.map(({ _key, question, answer }) => (
        <details className="group py-4" key={_key}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-lg [&::-webkit-details-marker]:hidden">
            {question}
            <span
              aria-hidden="true"
              className="text-2xl leading-none transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <Prose className="mt-3" value={answer} />
        </details>
      ))}
    </div>
  </SectionShell>
);
export default FaqSection;
