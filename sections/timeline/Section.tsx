import Prose from "@/components/portableText/Prose";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const TimelineSection = ({ section }: SectionProps<"timelineSection">) => (
  <SectionShell style={section.style}>
    <SectionHeading heading={section.heading} intro={section.intro} />
    <ol className="ml-2 space-y-8 border-l-2 pl-6">
      {section.entries?.map(
        ({ _key, title, organisation, period, description }) => (
          <li className="relative" key={_key}>
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-primary"
            />
            <h3 className="font-semibold text-xl">{title}</h3>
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
export default TimelineSection;
