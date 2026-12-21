import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const PriceListSection = ({ section }: SectionProps<"priceListSection">) => {
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <ul className="divide-y border-y">
        {section.items?.map(({ _key, name, price, description }) => (
          <li className="py-4" key={_key}>
            <div className="flex items-baseline justify-between gap-6">
              <ItemHeading className="type-subheading">{name}</ItemHeading>
              {price ? <p className="shrink-0 font-semibold">{price}</p> : null}
            </div>
            {description ? (
              <p className="mt-1 text-muted-foreground">{description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </SectionShell>
  );
};
export default PriceListSection;
