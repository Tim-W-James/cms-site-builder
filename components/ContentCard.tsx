import type { ReactNode } from "react";
import SanityImage from "@/components/SanityImage";
import SmartLink from "@/components/SmartLink";
import type { LinkTarget } from "@/lib/link";

type CardImage = Parameters<typeof SanityImage>[0]["image"] & {
  asset?: unknown;
};

const imageWidth = 800;
const imageSizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/**
 * A card with an optional image, title, small print and body. With a link,
 * the whole card is clickable.
 */
const ContentCard = ({
  title,
  image,
  to,
  meta,
  isImageCropped = true,
  heading: Heading = "h3",
  children,
}: {
  title: ReactNode;
  image?: CardImage | null;
  to?: LinkTarget | null;
  meta?: ReactNode;
  /** Whether the image is cropped to the same shape as other cards'. */
  isImageCropped?: boolean;
  /** The level that follows the heading above the cards. */
  heading?: "h2" | "h3";
  children?: ReactNode;
}) => (
  <article className="relative flex flex-col overflow-hidden rounded-lg bg-muted">
    {image?.asset && isImageCropped ? (
      <div className="relative aspect-[3/2]">
        <SanityImage
          className="object-cover"
          fill
          image={image}
          sizes={imageSizes}
        />
      </div>
    ) : null}
    {image?.asset && !isImageCropped ? (
      <SanityImage
        className="h-auto w-full"
        image={image}
        sizes={imageSizes}
        width={imageWidth}
      />
    ) : null}
    <div className="flex flex-col gap-2 p-5">
      <Heading className="type-subheading">
        {to ? (
          // Stretches the link over the whole card
          <SmartLink className="after:absolute after:inset-0" to={to}>
            {title}
          </SmartLink>
        ) : (
          title
        )}
      </Heading>
      {meta ? <p className="text-muted-foreground text-sm">{meta}</p> : null}
      {children}
    </div>
  </article>
);
export default ContentCard;
