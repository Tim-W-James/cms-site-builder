import SanityImage from "@/components/SanityImage";
import SmartLink from "@/components/SmartLink";
import { resolveLink } from "@/lib/link";
import { gridColumnsClassName } from "@/sections/gridColumns";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const imageHeight = 96;
const maxColumns = 3;

const PressSection = ({ section }: SectionProps<"pressSection">) => {
  const items = section.items ?? [];
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        linkId={headingLinkId(section)}
      />
      <ul
        className={`grid gap-10 text-center ${items.length > 1 ? gridColumnsClassName(Math.min(items.length, maxColumns)) : ""}`}
      >
        {items.map(({ _key, name, detail, quote, image, url }) => {
          const to = resolveLink({ type: "url", url, openInNewTab: true });
          return (
            <li className="flex flex-col items-center gap-3" key={_key}>
              {image?.asset ? (
                <SanityImage
                  className="h-24 w-auto max-w-48 object-contain"
                  height={imageHeight}
                  image={image}
                />
              ) : null}
              {quote ? (
                <blockquote className="text-balance text-lg">
                  “{quote}”
                </blockquote>
              ) : null}
              <div>
                <p className="font-semibold">
                  {to ? (
                    <SmartLink className="underline" to={to}>
                      {name}
                    </SmartLink>
                  ) : (
                    name
                  )}
                </p>
                {detail ? (
                  <p className="text-muted-foreground text-sm">{detail}</p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </SectionShell>
  );
};
export default PressSection;
