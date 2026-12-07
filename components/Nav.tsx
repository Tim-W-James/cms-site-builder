"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import SmartLink from "@/components/SmartLink";
import type { NavEntry, NavLinkEntry } from "@/lib/navigation";

const isCurrent = ({ to }: NavLinkEntry, pathname: string) =>
  to.kind === "internal" && to.href === pathname;

const linkClassName = (isActive: boolean) =>
  `block rounded-md px-3 py-2 hover:bg-muted ${isActive ? "font-semibold text-primary" : ""}`;

const NavItemLink = ({
  link,
  pathname,
}: {
  link: NavLinkEntry;
  pathname: string;
}) => {
  const isActive = isCurrent(link, pathname);
  return (
    <li>
      <SmartLink
        className={linkClassName(isActive)}
        isCurrentPage={isActive}
        to={link.to}
      >
        {link.label}
      </SmartLink>
    </li>
  );
};

/** A dropdown that closes on outside clicks and Escape, like a native menu. */
const NavGroup = ({
  label,
  links,
  pathname,
}: {
  label: string;
  links: NavLinkEntry[];
  pathname: string;
}) => {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (
        details?.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      ) {
        details.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      const details = detailsRef.current;
      if (details?.open && event.key === "Escape") {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const isActive = links.some((link) => isCurrent(link, pathname));
  return (
    <li>
      <details className="group relative" name="nav-group" ref={detailsRef}>
        <summary
          className={`${linkClassName(isActive)} flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden`}
        >
          {label}
          <span
            aria-hidden="true"
            className="text-xs transition-transform group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <ul className="pl-4 lg:absolute lg:right-0 lg:z-10 lg:mt-1 lg:min-w-48 lg:rounded-md lg:border lg:bg-background lg:p-1 lg:shadow-lg">
          {links.map((link) => (
            <NavItemLink key={link.key} link={link} pathname={pathname} />
          ))}
        </ul>
      </details>
    </li>
  );
};

const Navigation = ({
  entries,
  brand,
}: {
  entries: NavEntry[];
  /** Rendered as the home link, e.g. the site logo or title. */
  brand: ReactNode;
}) => {
  const pathname = usePathname();
  const menuId = useId();
  // Tracking where the menu was opened closes it after navigating elsewhere
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null);
  const isMenuOpen = menuOpenedAt === pathname;

  return (
    <nav aria-label="Main" className="border-b">
      <div className="site-container flex flex-wrap items-center justify-between gap-2 py-3">
        <Link className="font-semibold text-xl" href="/">
          {brand}
        </Link>
        <button
          aria-controls={menuId}
          aria-expanded={isMenuOpen}
          className="rounded-md border p-2 lg:hidden"
          onClick={() => setMenuOpenedAt(isMenuOpen ? null : pathname)}
          type="button"
        >
          <span className="sr-only">Toggle navigation</span>
          <svg
            aria-hidden="true"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div
          className={`${isMenuOpen ? "block" : "hidden"} w-full lg:block lg:w-auto`}
          id={menuId}
        >
          {/* Remounting on navigation closes any open dropdown */}
          <ul
            className="flex flex-col gap-1 pt-2 lg:flex-row lg:pt-0"
            key={pathname}
          >
            {entries.map((entry) =>
              entry.kind === "group" ? (
                <NavGroup
                  key={entry.key}
                  label={entry.label}
                  links={entry.links}
                  pathname={pathname}
                />
              ) : (
                <NavItemLink key={entry.key} link={entry} pathname={pathname} />
              ),
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navigation;
