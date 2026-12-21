import { stegaClean } from "next-sanity";
import { parseEmbed } from "@/lib/embed";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const heights = { short: 400, medium: 600, tall: 900 } as const;

const EmbedSection = ({ section }: SectionProps<"embedSection">) => {
  const embed = parseEmbed(stegaClean(section.code));
  if (!embed) {
    return null;
  }

  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <iframe
        allow="encrypted-media; fullscreen; payment"
        className="w-full rounded-lg"
        height={embed.height ?? heights[stegaClean(section.height) ?? "medium"]}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        src={embed.src}
        title={stegaClean(section.title) ?? "Embedded content"}
      />
    </SectionShell>
  );
};
export default EmbedSection;
