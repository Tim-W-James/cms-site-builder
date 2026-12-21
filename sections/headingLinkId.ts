import { stegaClean } from "next-sanity";

/** A section's `id`, if visitors can copy a link to it from its heading. */
export const headingLinkId = ({
  anchor,
  hasHeadingLinks,
}: {
  anchor?: string | null;
  hasHeadingLinks?: boolean | null;
}) => (hasHeadingLinks && stegaClean(anchor)) || undefined;
