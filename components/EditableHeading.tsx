import { stegaClean } from "next-sanity";
import HeadingLink from "@/components/HeadingLink";

/**
 * A heading that can be centred with any letter spacing. Previews append
 * invisible characters that make text editable, and Firefox adds letter
 * spacing to each, which pushes the heading out of place. Only the visible text
 * is spaced here; the rest stays directly inside the heading, as Sanity makes
 * the element around it clickable.
 */
const EditableHeading = ({
  as: Heading,
  className,
  text,
  linkId,
}: {
  as: "h1" | "h2";
  className: string;
  text: string | null | undefined;
  /** The `id` of the section it heads, if visitors can copy a link to it. */
  linkId?: string;
}) => {
  const visible = stegaClean(text) ?? "";
  const hidden = text?.slice(visible.length);
  const link = linkId ? <HeadingLink id={linkId} /> : null;
  return hidden ? (
    <Heading className={`group/heading ${className} tracking-normal`}>
      <span className={className}>{visible}</span>
      {hidden}
      {link}
    </Heading>
  ) : (
    <Heading className={`group/heading ${className}`}>
      {visible}
      {link}
    </Heading>
  );
};
export default EditableHeading;
