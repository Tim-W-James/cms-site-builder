import { stegaClean } from "next-sanity";
import BackgroundSlideshow from "@/components/BackgroundSlideshow";
import BackgroundVideo from "@/components/BackgroundVideo";
import SanityImage from "@/components/SanityImage";
import type { SectionProps } from "@/sections/types";

type Hero = SectionProps<"heroSection">["section"];

/** A banner's image, with its video or slideshow if it has one. */
const HeroBackground = ({
  image,
  videoUrl,
  moreImages,
  isFirst,
}: {
  image: NonNullable<Hero["image"]>;
  videoUrl: Hero["videoUrl"];
  moreImages: Hero["moreImages"];
  isFirst: boolean;
}) => {
  const slides = (moreImages ?? []).filter(({ asset }) => asset);
  const mainImage = (
    <SanityImage
      className="-z-20 object-cover"
      fill
      image={image}
      preload={isFirst}
      sizes="100vw"
    />
  );
  if (videoUrl) {
    return (
      <>
        {mainImage}
        <BackgroundVideo src={stegaClean(videoUrl)} />
      </>
    );
  }
  return slides.length > 0 ? (
    <BackgroundSlideshow
      slides={[
        { key: "main", image: mainImage },
        ...slides.map((slide) => ({
          key: slide._key,
          image: (
            <SanityImage
              className="object-cover"
              fill
              image={slide}
              sizes="100vw"
            />
          ),
        })),
      ]}
    />
  ) : (
    mainImage
  );
};
export default HeroBackground;
