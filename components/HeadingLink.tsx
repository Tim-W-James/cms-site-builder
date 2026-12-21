"use client";

import { CheckmarkIcon } from "@sanity/icons/Checkmark";
import { LinkIcon } from "@sanity/icons/Link";
import { useCopyToClipboard } from "@/components/useCopyToClipboard";

/**
 * Copies the address of a heading, and goes to it. Place it in an element with
 * the `group/heading` class: with a mouse, it's hidden until that is hovered.
 */
const HeadingLink = ({ id }: { id: string }) => {
  const { isCopied, copy } = useCopyToClipboard();
  const Icon = isCopied ? CheckmarkIcon : LinkIcon;
  return (
    <>
      <a
        aria-label="Copy link to this heading"
        className={`ml-1 inline-flex rounded-sm p-1 align-middle text-base text-muted-foreground no-underline transition-opacity hover:text-foreground focus-visible:opacity-100 group-hover/heading:opacity-100 ${isCopied ? "" : "pointer-fine:opacity-0"}`}
        href={`#${id}`}
        onClick={() => {
          const { origin, pathname } = window.location;
          copy(`${origin}${pathname}#${id}`);
        }}
        title="Copy link"
      >
        <Icon aria-hidden="true" className="size-5" />
      </a>
      <span aria-live="polite" className="sr-only">
        {isCopied ? "Link copied" : ""}
      </span>
    </>
  );
};
export default HeadingLink;
