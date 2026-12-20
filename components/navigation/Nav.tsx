"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useId, useState } from "react";
import NavEntryList from "@/components/navigation/NavEntryList";
import type { NavEntry } from "@/lib/navigation";
import type { Navigation as NavigationDocument } from "@/sanity.types";

export type MenuLayout = NonNullable<NavigationDocument["layout"]>;

type LayoutClassNames = Record<
  "nav" | "container" | "toggle" | "panel" | "list" | "dropdown",
  string
>;

/** Links in a row on wide screens, collapsing behind a button on small ones. */
const rowClassNames = {
  nav: "",
  toggle: "lg:hidden",
  panel: "lg:block lg:w-auto",
  list: "lg:flex-row lg:flex-wrap lg:pt-0",
  dropdown:
    "lg:absolute lg:z-10 lg:mt-1 lg:max-h-[70dvh] lg:min-w-48 lg:overflow-y-auto lg:rounded-md lg:border lg:surface-default lg:p-1 lg:shadow-lg",
};

const standardClassNames = {
  ...rowClassNames,
  container: "",
  dropdown: `${rowClassNames.dropdown} lg:right-0`,
};

const layoutClassNames: Record<MenuLayout, LayoutClassNames> = {
  standard: standardClassNames,
  hero: standardClassNames,
  left: {
    ...rowClassNames,
    container: "lg:justify-start lg:gap-6",
    dropdown: `${rowClassNames.dropdown} lg:left-0`,
  },
  centered: {
    ...rowClassNames,
    container: "lg:flex-col",
    list: `${rowClassNames.list} lg:justify-center`,
    dropdown: `${rowClassNames.dropdown} lg:left-1/2 lg:-translate-x-1/2`,
  },
  button: {
    nav: "",
    container: "",
    toggle: "",
    panel: "",
    list: "",
    dropdown: "",
  },
  side: {
    nav: "lg:border-b-0",
    container:
      "lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-6 lg:py-6",
    toggle: "lg:hidden",
    panel: "lg:block",
    list: "lg:pt-0",
    dropdown: "",
  },
};

const Navigation = ({
  entries,
  brand,
  layout,
  hasTabBar,
}: {
  entries: NavEntry[];
  /** Rendered as the home link, e.g. the site logo or title. */
  brand: ReactNode;
  layout: MenuLayout;
  /** Whether a tab bar replaces the links on small screens. */
  hasTabBar: boolean;
}) => {
  const classNames = layoutClassNames[layout];
  const smallScreenClassName = hasTabBar ? "max-lg:hidden" : "";
  const pathname = usePathname();
  const menuId = useId();
  // Tracking where the menu was opened closes it after navigating elsewhere
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null);
  const isMenuOpen = menuOpenedAt === pathname;

  return (
    <nav aria-label="Main" className={`border-b ${classNames.nav}`}>
      <div
        className={`site-container flex flex-wrap items-center justify-between gap-2 py-3 ${classNames.container}`}
      >
        <Link className="font-semibold text-xl" href="/">
          {brand}
        </Link>
        <button
          aria-controls={menuId}
          aria-expanded={isMenuOpen}
          className={`rounded-md border p-2 ${classNames.toggle} ${smallScreenClassName}`}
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
          className={`${isMenuOpen ? "block" : "hidden"} w-full ${classNames.panel} ${smallScreenClassName}`}
          id={menuId}
        >
          {/* Remounting on navigation closes any open dropdown */}
          <ul
            className={`flex flex-col gap-1 pt-2 ${classNames.list}`}
            key={pathname}
          >
            <NavEntryList
              dropdownClassName={classNames.dropdown}
              entries={entries}
              pathname={pathname}
            />
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navigation;
