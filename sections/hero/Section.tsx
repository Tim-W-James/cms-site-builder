import { stegaClean } from "next-sanity";
import ButtonGroup from "@/components/ButtonGroup";
import SanityImage from "@/components/SanityImage";
import HeroBackground from "@/sections/hero/HeroBackground";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const HeroSection = ({ section, isFirst }: SectionProps<"heroSection">) => {
  const { heading, subheading, buttons, style } = section;
  const layout = stegaClean(section.layout) ?? "split";
  const image =
    layout !== "centered" && section.image?.asset ? section.image : null;
  // As the first section, the banner heading is the page's main heading
  const Heading = isFirst ? "h1" : "h2";
  const headingClassName = "type-banner text-balance";

  if (layout === "overlay" && image) {
    return (
      <section
        className={`relative isolate overflow-hidden text-white ${section.isFullHeight ? "flex min-h-svh items-center" : ""}`}
        // Lets the menu sit over the image; see `over-hero` in globals.css
        data-page-hero={isFirst || undefined}
      >
        <HeroBackground
          image={image}
          isFirst={isFirst}
          moreImages={section.moreImages}
          videoUrl={section.videoUrl}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black/55"
        />
        <div className="site-container py-24 text-center sm:py-32">
          <Heading className={`${headingClassName} text-white`}>
            {heading}
          </Heading>
          {subheading ? (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
              {subheading}
            </p>
          ) : null}
          <ButtonGroup buttons={buttons} className="mt-8 justify-center" />
        </div>
      </section>
    );
  }

  const text = (
    <div className={image ? "" : "mx-auto max-w-3xl text-center"}>
      <Heading className={headingClassName}>{heading}</Heading>
      {subheading ? (
        <p className="mt-4 text-lg text-muted-foreground">{subheading}</p>
      ) : null}
      <ButtonGroup
        buttons={buttons}
        className={`mt-8 ${image ? "" : "justify-center"}`}
      />
    </div>
  );

  return (
    <SectionShell className="py-6 sm:py-12" style={style}>
      {image ? (
        <div className="grid items-center gap-10 md:grid-cols-2">
          {text}
          <SanityImage
            className="h-auto w-full rounded-lg"
            image={image}
            preload={isFirst}
            sizes="(min-width: 768px) 50vw, 100vw"
            width={800}
          />
        </div>
      ) : (
        text
      )}
    </SectionShell>
  );
};
export default HeroSection;
