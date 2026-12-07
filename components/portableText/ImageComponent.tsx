import { stegaClean } from "next-sanity";
import { Image } from "next-sanity/image";
import { publicEnv } from "@/lib/env/public";
import type { BodyType } from "@/lib/sanity/queries";

type Alignment = NonNullable<BodyType<"embeddedImage">["alignment"]>;

const alignmentClassNames = {
  left: "block",
  center: "mx-auto block",
  wrapLeft: "float-left mr-4 mb-2",
} as const satisfies Record<Alignment, string>;

const ImageComponent = ({
  value,
  isInline,
}: {
  value: BodyType<"embeddedImage">;
  isInline: boolean;
}) => {
  const { imageFile, imageDescription, imageWidth, alignment } = value;
  if (!imageFile?.asset) {
    return <span className="text-red-700">Please specify a valid image</span>;
  }

  // Display alongside text if the image appears inside a block text span
  const layoutClassName = isInline
    ? "inline-block"
    : alignmentClassNames[stegaClean(alignment) ?? "left"];

  return (
    <Image
      alt={imageDescription ?? ""}
      className={`h-auto max-w-full ${layoutClassName}`}
      dataset={publicEnv.dataset}
      projectId={publicEnv.projectId}
      src={imageFile}
      // Height is derived from the asset's aspect ratio
      width={imageWidth}
    />
  );
};

export default ImageComponent;
