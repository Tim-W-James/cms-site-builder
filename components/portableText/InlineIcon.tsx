import { stegaClean } from "next-sanity";
import MenuIcon from "@/components/MenuIcon";
import SmartLink from "@/components/SmartLink";
import Tooltip from "@/components/Tooltip";
import { resolveLink } from "@/lib/link";
import type { RichTextInline } from "@/lib/sanity/queries";

/** An icon within a line of text. It's decorative unless it has a tooltip. */
const InlineIcon = ({ value }: { value: RichTextInline<"inlineIcon"> }) => {
  const name = stegaClean(value.icon);
  if (!name) {
    return null;
  }

  const { tooltip } = value;
  const to = resolveLink(value.link);
  const icon = (
    <>
      <MenuIcon
        className="inline-block size-[1.25em] align-[-0.25em]"
        name={name}
      />
      {tooltip ? <span className="sr-only">{tooltip}</span> : null}
    </>
  );
  const content = to ? <SmartLink to={to}>{icon}</SmartLink> : icon;
  return tooltip ? (
    <Tooltip hasOwnText isFocusable={!to} text={tooltip}>
      {content}
    </Tooltip>
  ) : (
    content
  );
};
export default InlineIcon;
