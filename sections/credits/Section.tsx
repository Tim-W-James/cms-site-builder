import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const CreditsSection = ({ section }: SectionProps<"creditsSection">) => {
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <div className="space-y-10">
        {section.groups?.map((group) => (
          <div key={group._key}>
            {group.title ? (
              <ItemHeading className="type-subheading mb-3">
                {group.title}
              </ItemHeading>
            ) : null}
            <ul className="divide-y border-y">
              {group.credits?.map(({ _key, title, role, company, year }) => (
                <li
                  className="grid gap-x-6 py-2.5 sm:grid-cols-[2fr_1.5fr_1.5fr_minmax(4rem,auto)]"
                  key={_key}
                >
                  <p className="font-semibold">{title}</p>
                  {/* Empty cells keep the columns lined up on wide screens */}
                  <p className="empty:hidden sm:empty:block">{role}</p>
                  <p className="text-muted-foreground empty:hidden sm:empty:block">
                    {company}
                  </p>
                  <p className="text-muted-foreground empty:hidden sm:text-right sm:empty:block">
                    {year}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
export default CreditsSection;
