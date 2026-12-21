import ImageGallery from "@/components/ImageGallery";
import { headingLinkId } from "@/sections/headingLinkId";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const GallerySection = ({ section }: SectionProps<"gallerySection">) => (
  <SectionShell style={section.style}>
    <SectionHeading
      heading={section.heading}
      intro={section.intro}
      linkId={headingLinkId(section)}
    />
    <ImageGallery
      columns={section.columns}
      images={section.images}
      layout={section.layout}
    />
  </SectionShell>
);
export default GallerySection;
