import type { ComponentType } from "react";
import type { Section, SectionOf } from "@/lib/sanity/queries";
import RichTextSection from "@/sections/richText/Section";

type SectionType = Section["_type"];

/** Every section type must have a component; adding a schema without one fails type-checking. */
const sectionComponents: {
  [T in SectionType]: ComponentType<{ section: SectionOf<T> }>;
} = {
  richTextSection: RichTextSection,
};

const SectionView = <T extends SectionType>({
  section,
}: {
  section: SectionOf<T> & { _type: T };
}) => {
  const Component: ComponentType<{ section: SectionOf<T> }> =
    sectionComponents[section._type];
  return <Component section={section} />;
};

/** Renders a page's sections in order. */
const Sections = ({ sections }: { sections: Section[] | null | undefined }) =>
  sections?.map((section) => (
    <SectionView key={section._key} section={section} />
  ));
export default Sections;
