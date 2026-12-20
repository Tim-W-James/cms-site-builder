"use client";

import { ChevronDownIcon } from "@sanity/icons/ChevronDown";
import MenuIcon from "@/components/MenuIcon";
import { useDismissibleDetails } from "@/components/navigation/useDismissibleDetails";
import SmartLink from "@/components/SmartLink";
import {
  isCurrentLink,
  type NavEntry,
  type NavLinkEntry,
} from "@/lib/navigation";

const linkClassName = (isActive: boolean) =>
  `flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted ${isActive ? "type-menu-current text-primary" : ""}`;

const NavItemLink = ({
  link,
  pathname,
}: {
  link: NavLinkEntry;
  pathname: string;
}) => {
  const isActive = isCurrentLink(link, pathname);
  return (
    <li>
      <SmartLink
        className={linkClassName(isActive)}
        isCurrentPage={isActive}
        to={link.to}
      >
        {link.icon ? (
          <MenuIcon className="size-6 shrink-0" name={link.icon} />
        ) : null}
        {link.label}
      </SmartLink>
    </li>
  );
};

const NavGroup = ({
  group,
  pathname,
  dropdownClassName,
}: {
  group: Extract<NavEntry, { kind: "group" }>;
  pathname: string;
  dropdownClassName: string;
}) => {
  const detailsRef = useDismissibleDetails();
  const isActive = group.links.some((link) => isCurrentLink(link, pathname));
  return (
    <li>
      <details className="group relative" name="nav-group" ref={detailsRef}>
        <summary
          className={`${linkClassName(isActive)} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
        >
          {group.icon ? (
            <MenuIcon className="size-6 shrink-0" name={group.icon} />
          ) : null}
          {group.label}
          {/* Negative margins offset the blank space around the icon's shape */}
          <ChevronDownIcon
            aria-hidden="true"
            className="-mx-2 -my-0.5 size-7 shrink-0 transition-transform group-open:rotate-180"
          />
        </summary>
        <ul className={`pl-4 ${dropdownClassName}`}>
          {group.links.map((link) => (
            <NavItemLink key={link.key} link={link} pathname={pathname} />
          ))}
        </ul>
      </details>
    </li>
  );
};

/** Menu items as `<li>`s, with dropdowns expanding in place unless styled otherwise. */
const NavEntryList = ({
  entries,
  pathname,
  dropdownClassName = "",
}: {
  entries: NavEntry[];
  pathname: string;
  dropdownClassName?: string;
}) =>
  entries.map((entry) =>
    entry.kind === "group" ? (
      <NavGroup
        dropdownClassName={dropdownClassName}
        group={entry}
        key={entry.key}
        pathname={pathname}
      />
    ) : (
      <NavItemLink key={entry.key} link={entry} pathname={pathname} />
    ),
  );
export default NavEntryList;
