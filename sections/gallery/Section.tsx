import SanityImage from "@/components/SanityImage";
import { gridColumnsClassName } from "@/sections/gridColumns";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const GallerySection = ({ section }: SectionProps<"gallerySection">) => (
  <SectionShell style={section.style}>
    <SectionHeading heading={section.heading} intro={section.intro} />
    <div className={`grid gap-4 ${gridColumnsClassName(section.columns)}`}>
      {section.images?.map((image) =>
        image.asset ? (
          <figure key={image._key}>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <SanityImage
                className="object-cover"
                fill
                image={image}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            {image.caption ? (
              <figcaption className="mt-2 text-muted-foreground text-sm">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null,
      )}
    </div>
  </SectionShell>
);
export default GallerySection;
