"use client";

import { ChevronDownIcon } from "@sanity/icons/ChevronDown";
import { buttonClassName } from "@/components/buttonClassName";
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

const menuButtonClassName = `${buttonClassName()} flex items-center justify-center gap-2 px-4 py-2`;

const NavItemLink = ({
  link,
  pathname,
  isButton = false,
  onLinkClick,
}: {
  link: NavLinkEntry;
  pathname: string;
  isButton?: boolean;
  onLinkClick?: () => void;
}) => {
  const isActive = isCurrentLink(link, pathname);
  return (
    <li>
      <SmartLink
        className={isButton ? menuButtonClassName : linkClassName(isActive)}
        isCurrentPage={isActive}
        onClick={onLinkClick}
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
  onLinkClick,
}: {
  group: Extract<NavEntry, { kind: "group" }>;
  pathname: string;
  dropdownClassName: string;
  onLinkClick?: () => void;
}) => {
  const detailsRef = useDismissibleDetails();
  const isActive = group.links.some((link) => isCurrentLink(link, pathname));
  return (
    <li>
      <details className="group relative" name="nav-group" ref={detailsRef}>
        <summary
          aria-current={isActive ? "true" : undefined}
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
            <NavItemLink
              key={link.key}
              link={link}
              onLinkClick={onLinkClick}
              pathname={pathname}
            />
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
  onLinkClick,
}: {
  entries: NavEntry[];
  pathname: string;
  dropdownClassName?: string;
  /** Called when any link is followed, including one within the same page. */
  onLinkClick?: () => void;
}) =>
  entries.map((entry) =>
    entry.kind === "group" ? (
      <NavGroup
        dropdownClassName={dropdownClassName}
        group={entry}
        key={entry.key}
        onLinkClick={onLinkClick}
        pathname={pathname}
      />
    ) : (
      <NavItemLink
        isButton={entry.isButton}
        key={entry.key}
        link={entry}
        onLinkClick={onLinkClick}
        pathname={pathname}
      />
    ),
  );
export default NavEntryList;
