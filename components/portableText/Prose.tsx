import { type InferComponents, PortableText } from "next-sanity";
import HeadingBlock from "@/components/portableText/HeadingBlock";
import PortableTextRenderer from "@/components/portableText/PortableTextRenderer";
import type { HeadingIds } from "@/lib/headingIds";
import type { RichTextValue } from "@/lib/sanity/queries";

type HeadingOptions = {
  /** Names for the headings, so links can go to them. */
  headingIds?: HeadingIds;
  /** Whether visitors can copy a link to each named heading. */
  hasHeadingLinks?: boolean | null;
};

const buildComponents = ({ headingIds, hasHeadingLinks }: HeadingOptions) => {
  const headingProps = (key: string | undefined) => ({
    id: key ? headingIds?.get(key) : undefined,
    hasLink: hasHeadingLinks ?? false,
  });
  return {
    ...PortableTextRenderer,
    block: {
      h2: ({ children, value }) => (
        <HeadingBlock as="h2" {...headingProps(value._key)}>
          {children}
        </HeadingBlock>
      ),
      h3: ({ children, value }) => (
        <HeadingBlock as="h3" {...headingProps(value._key)}>
          {children}
        </HeadingBlock>
      ),
      h4: ({ children, value }) => (
        <HeadingBlock as="h4" {...headingProps(value._key)}>
          {children}
        </HeadingBlock>
      ),
    },
  } satisfies InferComponents<RichTextValue>;
};

/** Portable Text (`simpleText` or `richText`) styled as prose. */
const Prose = ({
  value,
  className = "",
  ...headingOptions
}: {
  value: RichTextValue | null | undefined;
  className?: string;
} & HeadingOptions) =>
  value && value.length > 0 ? (
    // flow-root contains floated images so they don't overlap what follows
    <div className={`prose prose-theme flow-root max-w-none ${className}`}>
      <PortableText
        components={buildComponents(headingOptions)}
        value={value}
      />
    </div>
  ) : null;
export default Prose;
