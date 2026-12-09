import { defineArrayMember, defineField } from "sanity";
import { clientSectionSchemaTypes } from "@/client/sections/schemaTypes";
import callToActionSection from "@/sections/callToAction/schema";
import cardGridSection from "@/sections/cardGrid/schema";
import contactSection from "@/sections/contact/schema";
import faqSection from "@/sections/faq/schema";
import gallerySection from "@/sections/gallery/schema";
import heroSection from "@/sections/hero/schema";
import imageTextSection from "@/sections/imageText/schema";
import richTextSection from "@/sections/richText/schema";
import testimonialsSection from "@/sections/testimonials/schema";
import timelineSection from "@/sections/timeline/schema";
import videoSection from "@/sections/video/schema";

/** Schema types for every section an editor can add to a page, in menu order. */
export const sectionSchemaTypes = [
  heroSection,
  richTextSection,
  imageTextSection,
  cardGridSection,
  callToActionSection,
  gallerySection,
  testimonialsSection,
  faqSection,
  videoSection,
  timelineSection,
  contactSection,
  ...clientSectionSchemaTypes,
];

/** Preview thumbnails for the insert menu, in `public/studio/sections/`. */
const previewImageUrl = (schemaTypeName: string) =>
  `/studio/sections/${schemaTypeName}.svg`;

/** The page builder field shared by the home page and pages. */
export const sectionsField = (group?: string) =>
  defineField({
    name: "sections",
    title: "Page content",
    description:
      "The page is built from sections, shown top to bottom. Use Add item to choose one, and drag to reorder.",
    type: "array",
    group,
    of: sectionSchemaTypes.map(({ name }) => defineArrayMember({ type: name })),
    options: {
      insertMenu: {
        filter: false,
        views: [{ name: "grid", previewImageUrl }, { name: "list" }],
      },
    },
  });
