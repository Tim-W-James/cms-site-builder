import { Image } from "next-sanity/image";
import { publicEnv } from "@/lib/env/public";
import type { BodyType } from "@/lib/sanity/queries";

const ImageComponent = ({
  value,
  isInline,
}: {
  value: BodyType<"embeddedImage">;
  isInline: boolean;
}) => {
  const { imageFile, imageDescription, imageWidth, wrapText } = value;
  if (!imageFile?.asset) {
    return <span className="text-danger">Please specify a valid image</span>;
  }

  return (
    <Image
      alt={imageDescription ?? ""}
      dataset={publicEnv.dataset}
      projectId={publicEnv.projectId}
      src={imageFile}
      // Display alongside text if the image appears inside a block text span
      style={{
        display: isInline ? "inline-block" : "block",
        float: wrapText ? "left" : "none",
      }}
      // Height is derived from the asset's aspect ratio
      width={imageWidth}
    />
  );
};

export default ImageComponent;
