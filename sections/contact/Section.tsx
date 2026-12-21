import { stegaClean } from "next-sanity";
import SmartLink from "@/components/SmartLink";
import { toContactLinks } from "@/lib/contactLinks";
import { formatOpeningHours } from "@/lib/openingHours";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const ContactSection = ({ section }: SectionProps<"contactSection">) => {
  const links = section.contact ? toContactLinks(section.contact) : [];
  const openingHours = formatOpeningHours(
    stegaClean(section.contact?.openingHours),
  );
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell isCentered style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      {links.length > 0 ? (
        <ul className="flex flex-col items-center gap-3 text-lg">
          {links.map(({ key, label, to }) => (
            <li key={key}>
              <SmartLink className="text-primary underline" to={to}>
                {label}
              </SmartLink>
            </li>
          ))}
        </ul>
      ) : null}
      {openingHours.length > 0 ? (
        <div className="mt-8">
          <ItemHeading className="type-subheading">Opening hours</ItemHeading>
          <dl className="mt-3 inline-grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-left">
            {openingHours.map(({ key, days, hours }) => (
              <div className="contents" key={key}>
                <dt>{days}</dt>
                <dd className="text-muted-foreground">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
      {links.length === 0 && openingHours.length === 0 ? (
        <p className="text-muted-foreground">
          Add contact details in Settings to show them here.
        </p>
      ) : null}
    </SectionShell>
  );
};
export default ContactSection;
