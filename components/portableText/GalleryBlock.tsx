import ImageGallery from "@/components/ImageGallery";
import type { RichTextType } from "@/lib/sanity/queries";

const GalleryBlock = ({ value }: { value: RichTextType<"galleryBlock"> }) => (
  <div className="not-prose clear-both my-8">
    <ImageGallery
      columns={value.columns}
      images={value.images}
      layout={value.layout}
    />
  </div>
);
export default GalleryBlock;
