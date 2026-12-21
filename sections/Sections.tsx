import { stegaClean } from "next-sanity";
import type { ComponentType } from "react";
import { clientSectionComponents } from "@/client/sections/components";
import { assignSectionHeadingIds } from "@/lib/headingIds";
import type { Section } from "@/lib/sanity/queries";
import CallToActionSection from "@/sections/callToAction/Section";
import CardGridSection from "@/sections/cardGrid/Section";
import ContactSection from "@/sections/contact/Section";
import CreditsSection from "@/sections/credits/Section";
import EmbedSection from "@/sections/embed/Section";
import EventsSection from "@/sections/events/Section";
import FaqSection from "@/sections/faq/Section";
import GallerySection from "@/sections/gallery/Section";
import HeroSection from "@/sections/hero/Section";
import ImageTextSection from "@/sections/imageText/Section";
import LogosSection from "@/sections/logos/Section";
import PeopleSection from "@/sections/people/Section";
import PressSection from "@/sections/press/Section";
import PriceListSection from "@/sections/priceList/Section";
import PricingSection from "@/sections/pricing/Section";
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
  pressSection: PressSection,
  logosSection: LogosSection,
  pricingSection: PricingSection,
  priceListSection: PriceListSection,
  faqSection: FaqSection,
  videoSection: VideoSection,
  timelineSection: TimelineSection,
  creditsSection: CreditsSection,
  eventsSection: EventsSection,
  peopleSection: PeopleSection,
  contactSection: ContactSection,
  embedSection: EmbedSection,
  ...clientSectionComponents,
};

const SectionView = <T extends SectionType>({
  section,
  ...props
}: SectionProps<T> & { section: { _type: T } }) => {
  const Component: ComponentType<SectionProps<T>> =
    sectionComponents[section._type];
  const content = <Component section={section} {...props} />;
  // Client sections may not have a link name
  const anchor = "anchor" in section ? stegaClean(section.anchor) : null;
  return anchor ? (
    // Focusable by script, so links to it move keyboard users here too
    <div className="outline-none" id={anchor} tabIndex={-1}>
      {content}
    </div>
  ) : (
    content
  );
};

/** Renders a page's sections in order. */
const Sections = ({
  sections,
  isBelowContent = false,
  takenIds,
}: {
  sections: Section[] | null | undefined;
  /** Whether other content, with the page's `<h1>`, comes before the sections. */
  isBelowContent?: boolean;
  /** Ids of headings elsewhere on the page, so none are repeated. */
  takenIds?: readonly string[];
}) => {
  const headingIds = assignSectionHeadingIds(sections, takenIds);
  return sections?.map((section, index) => (
    <SectionView
      headingIds={headingIds.get(section._key)}
      isFirst={index === 0 && !isBelowContent}
      key={section._key}
      section={section}
    />
  ));
};
export default Sections;
