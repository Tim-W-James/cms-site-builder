import type { ComponentType } from "react";
import { clientSectionComponents } from "@/client/sections/components";
import type { Section } from "@/lib/sanity/queries";
import CallToActionSection from "@/sections/callToAction/Section";
import CardGridSection from "@/sections/cardGrid/Section";
import ContactSection from "@/sections/contact/Section";
import FaqSection from "@/sections/faq/Section";
import GallerySection from "@/sections/gallery/Section";
import HeroSection from "@/sections/hero/Section";
import ImageTextSection from "@/sections/imageText/Section";
import RichTextSection from "@/sections/richText/Section";
import TestimonialsSection from "@/sections/testimonials/Section";
import TimelineSection from "@/sections/timeline/Section";
import type { SectionProps, SectionType } from "@/sections/types";
import VideoSection from "@/sections/video/Section";

/**
 * Every section type must have a component, template and client sections
 * alike; adding a schema without one fails type-checking.
 */
const sectionComponents: {
  [T in SectionType]: ComponentType<SectionProps<T>>;
} = {
  heroSection: HeroSection,
  richTextSection: RichTextSection,
  imageTextSection: ImageTextSection,
  cardGridSection: CardGridSection,
  callToActionSection: CallToActionSection,
  gallerySection: GallerySection,
  testimonialsSection: TestimonialsSection,
  faqSection: FaqSection,
  videoSection: VideoSection,
  timelineSection: TimelineSection,
  contactSection: ContactSection,
  ...clientSectionComponents,
};

const SectionView = <T extends SectionType>({
  section,
  isFirst,
}: SectionProps<T> & { section: { _type: T } }) => {
  const Component: ComponentType<SectionProps<T>> =
    sectionComponents[section._type];
  return <Component isFirst={isFirst} section={section} />;
};

/** Renders a page's sections in order. */
const Sections = ({ sections }: { sections: Section[] | null | undefined }) =>
  sections?.map((section, index) => (
    <SectionView isFirst={index === 0} key={section._key} section={section} />
  ));
export default Sections;
