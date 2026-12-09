import { Image, type ImageProps } from "next-sanity/image";
import { publicEnv } from "@/lib/env/public";

type SanityImageProps = Omit<
  ImageProps,
  "src" | "alt" | "projectId" | "dataset"
> & {
  image: ImageProps["src"] & { alt?: string | null };
  /** Overrides the image's own description. */
  alt?: string;
};

/** A Sanity image object rendered with its crop, hotspot and description. */
const SanityImage = ({ image, alt, ...props }: SanityImageProps) => (
  <Image
    alt={alt ?? image.alt ?? ""}
    dataset={publicEnv.dataset}
    projectId={publicEnv.projectId}
    src={image}
    {...props}
  />
);
export default SanityImage;
