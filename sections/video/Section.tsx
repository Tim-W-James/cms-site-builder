import { stegaClean } from "next-sanity";
import { parseVideoUrl } from "@/lib/video";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";
import VideoPlayer from "@/sections/video/VideoPlayer";

const VideoSection = ({ section }: SectionProps<"videoSection">) => {
  const video = parseVideoUrl(stegaClean(section.url));
  if (!video) {
    return null;
  }

  return (
    <SectionShell style={section.style}>
      <SectionHeading heading={section.heading} />
      <figure>
        <VideoPlayer
          title={stegaClean(section.title) ?? "Video"}
          video={video}
        />
        {section.caption ? (
          <figcaption className="mt-2 text-muted-foreground text-sm">
            {section.caption}
          </figcaption>
        ) : null}
      </figure>
    </SectionShell>
  );
};
export default VideoSection;
