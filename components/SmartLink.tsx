import Link from "next/link";
import type { ReactNode } from "react";
import type { LinkTarget } from "@/lib/link";

/** Renders a resolved link: client-side navigation within the site, a plain anchor elsewhere. */
const SmartLink = ({
  to,
  className,
  isCurrentPage,
  children,
}: {
  to: LinkTarget;
  className?: string;
  isCurrentPage?: boolean;
  children: ReactNode;
}) =>
  to.kind === "internal" ? (
    <Link
      aria-current={isCurrentPage ? "page" : undefined}
      className={className}
      href={to.href}
    >
      {children}
    </Link>
  ) : (
    <a
      className={className}
      href={to.href}
      rel={to.openInNewTab ? "noopener noreferrer" : undefined}
      target={to.openInNewTab ? "_blank" : undefined}
    >
      {children}
    </a>
  );
export default SmartLink;
