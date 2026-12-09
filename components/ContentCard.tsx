import type { ReactNode } from "react";
import SanityImage from "@/components/SanityImage";
import SmartLink from "@/components/SmartLink";
import type { LinkTarget } from "@/lib/link";

type CardImage = Parameters<typeof SanityImage>[0]["image"] & {
  asset?: unknown;
};

/**
 * A card with an optional image, title, small print and body. With a link,
 * the whole card is clickable.
 */
const ContentCard = ({
  title,
  image,
  to,
  meta,
  children,
}: {
  title: ReactNode;
  image?: CardImage | null;
  to?: LinkTarget | null;
  meta?: ReactNode;
  children?: ReactNode;
}) => (
  <article className="relative flex flex-col overflow-hidden rounded-lg bg-muted">
    {image?.asset ? (
      <div className="relative aspect-[3/2]">
        <SanityImage
          className="object-cover"
          fill
          image={image}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
    ) : null}
    <div className="flex flex-col gap-2 p-5">
      <h3 className="font-semibold text-xl">
        {to ? (
          // Stretches the link over the whole card
          <SmartLink className="after:absolute after:inset-0" to={to}>
            {title}
          </SmartLink>
        ) : (
          title
        )}
      </h3>
      {meta ? <p className="text-muted-foreground text-sm">{meta}</p> : null}
      {children}
    </div>
  </article>
);
export default ContentCard;
