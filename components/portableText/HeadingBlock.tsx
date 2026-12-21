import type { ReactNode } from "react";
import HeadingLink from "@/components/HeadingLink";

/** A heading within rich text, which links can go to when it has an `id`. */
const HeadingBlock = ({
  as: Heading,
  id,
  hasLink,
  children,
}: {
  as: "h2" | "h3" | "h4";
  id: string | undefined;
  hasLink: boolean;
  children: ReactNode;
}) =>
  id ? (
    // Focusable by script, so links to it move keyboard users here too
    <Heading className="group/heading outline-none" id={id} tabIndex={-1}>
      {children}
      {hasLink ? <HeadingLink id={id} /> : null}
    </Heading>
  ) : (
    <Heading>{children}</Heading>
  );
export default HeadingBlock;
