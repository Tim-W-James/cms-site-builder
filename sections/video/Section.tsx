import Video from "@/components/Video";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const VideoSection = ({ section }: SectionProps<"videoSection">) => (
  <SectionShell style={section.style}>
    <SectionHeading heading={section.heading} linkId={headingLinkId(section)} />
    <Video
      caption={section.caption}
      coverImage={section.coverImage}
      shape={section.shape}
      title={section.title}
      url={section.url}
    />
  </SectionShell>
);
export default VideoSection;
