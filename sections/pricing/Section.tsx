import { CheckmarkIcon } from "@sanity/icons/Checkmark";
import ButtonGroup from "@/components/ButtonGroup";
import { gridColumnsClassName } from "@/sections/gridColumns";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const maxColumns = 4;
const defaultColumns = 3;

/** Fills the row for up to four packages, then wraps in threes. */
const planGridClassName = (count: number) =>
  count === 1
    ? "mx-auto max-w-md"
    : gridColumnsClassName(count <= maxColumns ? count : defaultColumns);

const PricingSection = ({ section }: SectionProps<"pricingSection">) => {
  const plans = section.plans ?? [];
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <ul className={`grid gap-6 ${planGridClassName(plans.length)}`}>
        {plans.map(
          ({
            _key,
            name,
            badge,
            price,
            period,
            description,
            features,
            buttons,
          }) => (
            <li
              className={`flex flex-col rounded-lg border-2 bg-muted p-6 ${badge ? "border-primary" : "border-transparent"}`}
              key={_key}
            >
              {badge ? (
                <p className="mb-3 self-start rounded-full bg-primary px-3 py-1 text-primary-foreground text-sm">
                  {badge}
                </p>
              ) : null}
              <ItemHeading className="type-subheading">{name}</ItemHeading>
              <p className="mt-2">
                <span className="type-heading">{price}</span>
                {period ? (
                  <span className="text-muted-foreground text-sm">
                    {" "}
                    {period}
                  </span>
                ) : null}
              </p>
              {description ? (
                <p className="mt-3 text-muted-foreground">{description}</p>
              ) : null}
              {features && features.length > 0 ? (
                <ul className="mt-5 space-y-2">
                  {features.map((feature) => (
                    <li className="flex gap-2" key={feature}>
                      <CheckmarkIcon
                        aria-hidden="true"
                        className="size-6 shrink-0 text-primary"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              ) : null}
              {/* Lines the buttons up along the bottom of the row */}
              <ButtonGroup buttons={buttons} className="mt-auto pt-6" />
            </li>
          ),
        )}
      </ul>
    </SectionShell>
  );
};
export default PricingSection;
