import Prose from "@/components/portableText/Prose";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const TimelineSection = ({ section }: SectionProps<"timelineSection">) => {
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <ol className="ml-2 space-y-8 border-l-2 pl-6">
        {section.entries?.map(
          ({ _key, title, organisation, period, description }) => (
            <li className="relative" key={_key}>
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-primary"
              />
              <ItemHeading className="type-subheading">{title}</ItemHeading>
              {organisation || period ? (
                <p className="text-muted-foreground">
                  {[organisation, period].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              <Prose className="mt-2" value={description} />
            </li>
          ),
        )}
      </ol>
    </SectionShell>
  );
};
export default TimelineSection;
