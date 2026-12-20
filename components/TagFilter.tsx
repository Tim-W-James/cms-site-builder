import TagList from "@/components/TagList";
import type { Tag } from "@/lib/tags";

/** Links to every tag in a blog or portfolio, or nothing if none are used. */
const TagFilter = ({
  label,
  all,
  tags,
  currentSlug,
  tagHref,
}: {
  label: string;
  /** The link to the unfiltered list. */
  all: { label: string; href: string; isCurrent: boolean };
  tags: Tag[];
  currentSlug?: string;
  tagHref: (slug: string) => string;
}) =>
  tags.length > 0 ? (
    <nav aria-label={label}>
      <TagList
        tags={[
          { key: "", ...all },
          ...tags.map(({ name, slug }) => ({
            key: slug,
            label: name,
            href: tagHref(slug),
            isCurrent: slug === currentSlug,
          })),
        ]}
      />
    </nav>
  ) : null;
export default TagFilter;
