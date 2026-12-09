import SmartLink from "@/components/SmartLink";
import { toContactLinks } from "@/lib/contactLinks";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const ContactSection = ({ section }: SectionProps<"contactSection">) => {
  const links = section.contact ? toContactLinks(section.contact) : [];
  return (
    <SectionShell className="text-center" style={section.style}>
      <SectionHeading heading={section.heading} intro={section.intro} />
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
      ) : (
        <p className="text-muted-foreground">
          Add an email address, phone number or social media links in Settings
          to show them here.
        </p>
      )}
    </SectionShell>
  );
};
export default ContactSection;
