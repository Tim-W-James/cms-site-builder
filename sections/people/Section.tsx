import Prose from "@/components/portableText/Prose";
import SanityImage from "@/components/SanityImage";
import SmartLink from "@/components/SmartLink";
import { toContactLinks } from "@/lib/contactLinks";
import { gridColumnsClassName } from "@/sections/gridColumns";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const PeopleSection = ({ section }: SectionProps<"peopleSection">) => {
  const ItemHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <ul className={`grid gap-8 ${gridColumnsClassName(section.columns)}`}>
        {section.people?.map(
          ({ _key, name, role, photo, bio, email, phone, url }) => {
            const links = toContactLinks({
              email,
              phone,
              socialLinks: [{ _key: "website", platform: "website", url }],
            });
            return (
              <li key={_key}>
                {photo?.asset ? (
                  <div className="relative mb-4 aspect-square overflow-hidden rounded-lg">
                    <SanityImage
                      className="object-cover"
                      fill
                      image={photo}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                ) : null}
                <ItemHeading className="type-subheading">{name}</ItemHeading>
                {role ? <p className="text-muted-foreground">{role}</p> : null}
                <Prose className="mt-2" value={bio} />
                {links.length > 0 ? (
                  <ul className="mt-3 space-y-1">
                    {links.map(({ key, label, to }) => (
                      <li key={key}>
                        <SmartLink
                          className="break-words text-primary underline"
                          to={to}
                        >
                          {label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          },
        )}
      </ul>
    </SectionShell>
  );
};
export default PeopleSection;
