import Video from "@/components/Video";
import type { RichTextType } from "@/lib/sanity/queries";

const VideoBlock = ({ value }: { value: RichTextType<"videoBlock"> }) => (
  <div className="not-prose clear-both my-8">
    <Video
      caption={value.caption}
      coverImage={value.coverImage}
      shape={value.shape}
      title={value.title}
      url={value.url}
    />
  </div>
);
export default VideoBlock;
