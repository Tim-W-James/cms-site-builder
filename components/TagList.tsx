import Link from "next/link";
import type { ReactNode } from "react";

export type TagLink = {
  key: string;
  label: ReactNode;
  href?: string;
  isCurrent?: boolean;
};

const tagClassName = "block rounded-full px-3 py-1 text-sm";

/** Tags as pills, linked where they have an address. */
const TagList = ({ tags }: { tags: TagLink[] }) => (
  <ul className="flex flex-wrap gap-2">
    {tags.map(({ key, label, href, isCurrent }) => (
      <li key={key}>
        {href ? (
          <Link
            aria-current={isCurrent ? "page" : undefined}
            className={`${tagClassName} ${isCurrent ? "bg-primary text-primary-foreground" : "bg-muted hover:text-primary"}`}
            href={href}
          >
            {label}
          </Link>
        ) : (
          <span className={`${tagClassName} bg-muted`}>{label}</span>
        )}
      </li>
    ))}
  </ul>
);
export default TagList;
