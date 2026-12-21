import { stegaClean } from "next-sanity";
import ContentCard from "@/components/ContentCard";
import DateText from "@/components/DateText";
import Prose from "@/components/portableText/Prose";
import { type LinkTarget, resolveLink } from "@/lib/link";
import { documentHref } from "@/lib/routes";
import { gridColumnsClassName } from "@/sections/gridColumns";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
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

const itemMeta = (item: Item) => {
  if (item._type !== "post") {
    return item.when;
  }
  return item.publishedAt ? <DateText isoDate={item.publishedAt} /> : null;
};

/** Cards written by the editor, or blog posts or projects. */
const CardGridSection = ({ section }: SectionProps<"cardGridSection">) => {
  // Only set when showing posts or projects, even if there are none yet
  const items =
    stegaClean(section.source) === "chosen"
      ? section.items
      : section.items?.slice(0, section.count ?? 3);
  const cardHeading = itemHeading(section.heading);
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      {items?.length === 0 ? (
        <p className="text-muted-foreground">Nothing here yet.</p>
      ) : null}
      <div className={`grid gap-6 ${gridColumnsClassName(section.columns)}`}>
        {items
          ? items.map((item) => (
              <ContentCard
                heading={cardHeading}
                image={item.coverImage}
                key={item._id}
                meta={itemMeta(item)}
                title={item.title}
                to={itemTarget(item)}
              >
                {item.summary ? <p>{item.summary}</p> : null}
              </ContentCard>
            ))
          : section.cards?.map((card) => (
              <ContentCard
                heading={cardHeading}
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
