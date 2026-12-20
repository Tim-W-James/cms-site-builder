import { stegaClean } from "next-sanity";
import GalleryCaption from "@/components/GalleryCaption";
import Lightbox from "@/components/Lightbox";
import SanityImage from "@/components/SanityImage";
import { hasCaption, type ImageCaption } from "@/lib/artwork";

type GalleryImage = Parameters<typeof SanityImage>[0]["image"] &
  ImageCaption & {
    _key: string;
    asset?: unknown;
  };

const gridClassNames: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const columnClassNames: Record<number, string> = {
  2: "sm:columns-2",
  3: "sm:columns-2 lg:columns-3",
  4: "sm:columns-2 lg:columns-4",
};

const defaultColumns = 3;
const thumbnailWidth = 800;
const enlargedWidth = 1920;

const thumbnailSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/**
 * Images that enlarge when clicked, cropped square in a grid or stacked in
 * columns at their original proportions.
 */
const ImageGallery = ({
  images,
  columns,
  layout,
}: {
  images: GalleryImage[] | null | undefined;
  columns?: number | null;
  layout?: string | null;
}) => {
  const isCropped = stegaClean(layout) !== "original";
  const columnCount = stegaClean(columns) ?? defaultColumns;
  const items = (images ?? []).flatMap((image) =>
    image.asset
      ? [
          {
            key: image._key,
            alt: stegaClean(image.alt) ?? undefined,
            caption: hasCaption(image) ? (
              <GalleryCaption
                availability={image.availability}
                caption={image.caption}
                dimensions={image.dimensions}
                medium={image.medium}
                title={image.title}
              />
            ) : null,
            thumbnail: isCropped ? (
              <span className="relative block aspect-square">
                <SanityImage
                  className="object-cover"
                  fill
                  image={image}
                  sizes={thumbnailSizes}
                />
              </span>
            ) : (
              <SanityImage
                className="h-auto w-full"
                image={image}
                sizes={thumbnailSizes}
                width={thumbnailWidth}
              />
            ),
            enlarged: (
              <SanityImage
                className="max-h-[80dvh] w-auto max-w-full object-contain"
                image={image}
                loading="eager"
                sizes="100vw"
                width={enlargedWidth}
              />
            ),
          },
        ]
      : [],
  );
  return items.length > 0 ? (
    <Lightbox
      className={
        isCropped
          ? `grid gap-4 ${gridClassNames[columnCount] ?? ""}`
          : `gap-4 ${columnClassNames[columnCount] ?? ""}`
      }
      itemClassName={isCropped ? "" : "mb-4 break-inside-avoid"}
      items={items}
    />
  ) : null;
};
export default ImageGallery;
