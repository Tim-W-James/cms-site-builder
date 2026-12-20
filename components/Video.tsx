import Image from "next/image";
import { type StegaBranded, stegaClean } from "next-sanity";
import SanityImage from "@/components/SanityImage";
import VideoPlayer from "@/components/VideoPlayer";
import {
  parseVideoUrl,
  type VideoShape,
  videoEmbedUrl,
  videoThumbnailUrl,
} from "@/lib/video";

type VideoProps = {
  url?: string | null;
  title?: string | null;
  caption?: string | null;
  coverImage?:
    | (Parameters<typeof SanityImage>[0]["image"] & { asset?: unknown })
    | null;
  shape?: VideoShape | StegaBranded<VideoShape> | null;
};

const coverSizes = "(min-width: 1280px) 80rem, 100vw";

/** The player's proportions, and a width that keeps tall ones on the screen. */
const shapeClassNames = {
  widescreen: { figure: "", player: "aspect-video" },
  cinema: { figure: "", player: "aspect-[2.39]" },
  square: { figure: "mx-auto max-w-xl", player: "aspect-square" },
  vertical: { figure: "mx-auto max-w-sm", player: "aspect-[9/16]" },
} as const satisfies Record<VideoShape, { figure: string; player: string }>;

/** A video with an optional caption, or nothing if its address isn't recognised. */
const Video = ({ url, title, caption, coverImage, shape }: VideoProps) => {
  const video = parseVideoUrl(stegaClean(url));
  if (!video) {
    return null;
  }

  const thumbnailUrl = videoThumbnailUrl(video);
  const youTubeCover = thumbnailUrl ? (
    <Image
      alt=""
      className="object-cover"
      fill
      sizes={coverSizes}
      src={thumbnailUrl}
    />
  ) : null;
  const classNames = shapeClassNames[stegaClean(shape) ?? "widescreen"];
  return (
    <figure className={classNames.figure}>
      <VideoPlayer
        className={classNames.player}
        cover={
          coverImage?.asset ? (
            <SanityImage
              alt=""
              className="object-cover"
              fill
              image={coverImage}
              sizes={coverSizes}
            />
          ) : (
            youTubeCover
          )
        }
        src={videoEmbedUrl(video)}
        title={stegaClean(title) ?? "Video"}
      />
      {caption ? (
        <figcaption className="mt-2 text-muted-foreground text-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
};
export default Video;
