import type { ReactNode } from "react";
import SmartLink from "@/components/SmartLink";
import { resolveLink } from "@/lib/link";
import type { RichTextMark } from "@/lib/sanity/queries";

/** Renders the link's text without a link when the link is incomplete. */
const LinkMark = ({
  children,
  value,
}: {
  children: ReactNode;
  value?: RichTextMark<"link">;
}) => {
  const to = resolveLink(value);
  return to ? <SmartLink to={to}>{children}</SmartLink> : children;
};
export default LinkMark;
