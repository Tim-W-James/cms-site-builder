import ContentCard from "@/components/ContentCard";
import Prose from "@/components/portableText/Prose";
import { formatDate } from "@/lib/date";
import { type LinkTarget, resolveLink } from "@/lib/link";
import { documentHref } from "@/lib/routes";
import { gridColumnsClassName } from "@/sections/gridColumns";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

type Item = NonNullable<
  SectionProps<"cardGridSection">["section"]["items"]
>[number];

const itemTarget = ({ _type, path }: Item): LinkTarget | null => {
  const href = documentHref(_type, path);
  return href ? { kind: "internal", href } : null;
};

/** Cards written by the editor, or the latest blog posts or projects. */
const CardGridSection = ({ section }: SectionProps<"cardGridSection">) => {
  const items = section.items?.slice(0, section.count ?? 3) ?? [];
  return (
    <SectionShell style={section.style}>
      <SectionHeading heading={section.heading} intro={section.intro} />
      <div className={`grid gap-6 ${gridColumnsClassName(section.columns)}`}>
        {items.length > 0
          ? items.map((item) => (
              <ContentCard
                image={item.coverImage}
                key={item._id}
                meta={
                  item._type === "post"
                    ? formatDate(item.publishedAt)
                    : item.when
                }
                title={item.title}
                to={itemTarget(item)}
              >
                {item.summary ? <p>{item.summary}</p> : null}
              </ContentCard>
            ))
          : section.cards?.map((card) => (
              <ContentCard
                image={card.image}
                key={card._key}
                title={card.title}
                to={resolveLink(card.link)}
              >
                <Prose value={card.text} />
              </ContentCard>
            ))}
      </div>
    </SectionShell>
  );
};
export default CardGridSection;
