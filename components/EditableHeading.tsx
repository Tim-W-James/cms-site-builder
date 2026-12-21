import { stegaClean } from "next-sanity";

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
}: {
  as: "h1" | "h2";
  className: string;
  text: string | null | undefined;
}) => {
  const visible = stegaClean(text) ?? "";
  const hidden = text?.slice(visible.length);
  return hidden ? (
    <Heading className={`${className} tracking-normal`}>
      <span className={className}>{visible}</span>
      {hidden}
    </Heading>
  ) : (
    <Heading className={className}>{visible}</Heading>
  );
};
export default EditableHeading;
