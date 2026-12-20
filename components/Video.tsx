import { stegaClean } from "next-sanity";
import VideoPlayer from "@/components/VideoPlayer";
import { parseVideoUrl } from "@/lib/video";

type VideoProps = {
  url?: string | null;
  title?: string | null;
  caption?: string | null;
};

/** A video with an optional caption, or nothing if its address isn't recognised. */
const Video = ({ url, title, caption }: VideoProps) => {
  const video = parseVideoUrl(stegaClean(url));
  return video ? (
    <figure>
      <VideoPlayer title={stegaClean(title) ?? "Video"} video={video} />
      {caption ? (
        <figcaption className="mt-2 text-muted-foreground text-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  ) : null;
};
export default Video;
