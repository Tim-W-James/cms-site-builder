import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { publicEnv } from "@/lib/env/public";

const builder = createImageUrlBuilder({
  projectId: publicEnv.projectId,
  dataset: publicEnv.dataset,
});

const shareImageSize = { width: 1200, height: 630 } as const;

type ImageWithAsset = { asset?: unknown } & SanityImageSource;

/**
 * A 1200×630 JPEG cropped around the image's hotspot, sized for social share
 * previews, or `undefined` when no image has been uploaded.
 */
export const shareImageUrl = (image: ImageWithAsset | null | undefined) =>
  image?.asset
    ? builder
        .image(image)
        .withOptions({ ...shareImageSize, fit: "crop", format: "jpg" })
        .url()
    : undefined;

/** An image scaled to a width, e.g. a logo for structured data. */
export const imageUrl = (
  image: ImageWithAsset | null | undefined,
  width: number,
) => (image?.asset ? builder.image(image).width(width).url() : undefined);

/**
 * A square PNG for favicons and app icons. Non-square images such as wide
 * logos are padded rather than cropped, or `undefined` without an image.
 */
export const squareImageUrl = (
  image: ImageWithAsset | null | undefined,
  size: number,
) =>
  image?.asset
    ? builder
        .image(image)
        .withOptions({ width: size, height: size, fit: "fill", format: "png" })
        .url()
    : undefined;
