import { stegaClean } from "next-sanity";
import { Image } from "next-sanity/image";
import { publicEnv } from "@/lib/env/public";
import type { RichTextType } from "@/lib/sanity/queries";

type ImageValue = RichTextType<"imageBlock">;
type Size = NonNullable<ImageValue["size"]>;
type Alignment = NonNullable<ImageValue["alignment"]>;

const sizes = {
  small: { className: "max-w-xs", width: 320 },
  medium: { className: "max-w-md", width: 448 },
  large: { className: "max-w-3xl", width: 768 },
  full: { className: "w-full", width: 1280 },
} as const satisfies Record<Size, { className: string; width: number }>;

const alignmentClassNames = {
  left: "",
  center: "mx-auto",
  wrapLeft: "float-left mt-0 mr-6 mb-2",
} as const satisfies Record<Alignment, string>;

const ImageBlock = ({ value }: { value: ImageValue }) => {
  const { image, alt, caption } = value;
  if (!image?.asset) {
    return null;
  }

  const size = sizes[stegaClean(value.size) ?? "large"];
  const alignment = alignmentClassNames[stegaClean(value.alignment) ?? "left"];
  return (
    <figure className={`${size.className} ${alignment}`}>
      <Image
        alt={alt ?? ""}
        className="my-0 h-auto w-full"
        dataset={publicEnv.dataset}
        projectId={publicEnv.projectId}
        sizes={`(min-width: ${size.width}px) ${size.width}px, 100vw`}
        src={image}
        // Height is derived from the asset's aspect ratio
        width={size.width}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
};
export default ImageBlock;
