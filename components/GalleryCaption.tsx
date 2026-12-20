import { stegaClean } from "next-sanity";
import { artworkAvailabilityTitle, type ImageCaption } from "@/lib/artwork";

/** An image's caption, after its details if it's a work of art. */
const GalleryCaption = ({
  caption,
  title,
  medium,
  dimensions,
  availability,
}: ImageCaption) => {
  const availabilityTitle = artworkAvailabilityTitle(stegaClean(availability));
  return (
    <>
      {title ? (
        <span className="block font-semibold italic">{title}</span>
      ) : null}
      {medium ? <span className="block">{medium}</span> : null}
      {dimensions ? <span className="block">{dimensions}</span> : null}
      {availabilityTitle ? (
        <span className="block font-semibold">{availabilityTitle}</span>
      ) : null}
      {caption ? <span className="block">{caption}</span> : null}
    </>
  );
};
export default GalleryCaption;
