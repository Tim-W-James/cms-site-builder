import { defineArrayMember, defineField } from "sanity";
import { clientSectionSchemaTypes } from "@/client/sections/schemaTypes";
import SectionItem from "@/schemas/fields/SectionItem";
import callToActionSection from "@/sections/callToAction/schema";
import cardGridSection from "@/sections/cardGrid/schema";
import contactSection from "@/sections/contact/schema";
import creditsSection from "@/sections/credits/schema";
import embedSection from "@/sections/embed/schema";
import eventsSection from "@/sections/events/schema";
import faqSection from "@/sections/faq/schema";
import gallerySection from "@/sections/gallery/schema";
import heroSection from "@/sections/hero/schema";
import imageTextSection from "@/sections/imageText/schema";
import logosSection from "@/sections/logos/schema";
import peopleSection from "@/sections/people/schema";
import pressSection from "@/sections/press/schema";
import priceListSection from "@/sections/priceList/schema";
import pricingSection from "@/sections/pricing/schema";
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
  pressSection,
  logosSection,
  pricingSection,
  priceListSection,
  faqSection,
  videoSection,
  timelineSection,
  creditsSection,
  eventsSection,
  peopleSection,
  contactSection,
  embedSection,
  ...clientSectionSchemaTypes,
];

/** Preview thumbnails for the insert menu, in `public/studio/sections/`. */
const previewImageUrl = (schemaTypeName: string) =>
  `/studio/sections/${schemaTypeName}.svg`;

/**
 * The page builder field shared by the home page, pages and projects. Pass a
 * title and description where the sections aren't the whole page.
 */
export const sectionsField = (
  group?: string,
  {
    title = "Page content",
    description = "The page is built from sections, shown top to bottom. Use Add item to choose one, and drag to reorder.",
  }: { title?: string; description?: string } = {},
) =>
  defineField({
    name: "sections",
    title,
    description,
    type: "array",
    group,
    of: sectionSchemaTypes.map(({ name }) =>
      defineArrayMember({ type: name, components: { item: SectionItem } }),
    ),
    options: {
      insertMenu: {
        filter: false,
        views: [{ name: "grid", previewImageUrl }, { name: "list" }],
      },
    },
  });
