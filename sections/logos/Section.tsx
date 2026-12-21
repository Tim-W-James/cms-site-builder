import SanityImage from "@/components/SanityImage";
import SmartLink from "@/components/SmartLink";
import { resolveLink } from "@/lib/link";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const logoHeight = 56;

const LogosSection = ({ section }: SectionProps<"logosSection">) => (
  <SectionShell isCentered style={section.style}>
    <SectionHeading heading={section.heading} linkId={headingLinkId(section)} />
    <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
      {section.logos?.map((logo) => {
        if (!logo.asset) {
          return null;
        }
        const to = resolveLink({
          type: "url",
          url: logo.url,
          openInNewTab: true,
        });
        const image = (
          <SanityImage
            // A linked logo with no name falls back to its address
            alt={logo.alt || to?.href}
            className="h-14 w-auto max-w-40 object-contain"
            height={logoHeight}
            image={logo}
          />
        );
        return (
          <li key={logo._key}>
            {to ? (
              <SmartLink
                className="block transition-opacity hover:opacity-75"
                to={to}
              >
                {image}
              </SmartLink>
            ) : (
              image
            )}
          </li>
        );
      })}
    </ul>
  </SectionShell>
);
export default LogosSection;
