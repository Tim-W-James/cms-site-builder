import Link from "next/link";
import type { ReactNode } from "react";
import type { LinkTarget } from "@/lib/link";

/** Renders a resolved link: client-side navigation within the site, a plain anchor elsewhere. */
const SmartLink = ({
  to,
  className,
  isCurrentPage,
  onClick,
  children,
}: {
  to: LinkTarget;
  className?: string;
  isCurrentPage?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) =>
  to.kind === "internal" ? (
    <Link
      aria-current={isCurrentPage ? "page" : undefined}
      className={className}
      href={to.href}
      onClick={onClick}
    >
      {children}
    </Link>
  ) : (
    <a
      className={className}
      href={to.href}
      onClick={onClick}
      rel={to.openInNewTab ? "noopener noreferrer" : undefined}
      target={to.openInNewTab ? "_blank" : undefined}
    >
      {children}
      {to.openInNewTab ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </a>
  );
export default SmartLink;
