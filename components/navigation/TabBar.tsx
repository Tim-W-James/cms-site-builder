"use client";

import { EllipsisHorizontalIcon } from "@sanity/icons/EllipsisHorizontal";
import { usePathname } from "next/navigation";
import MenuIcon from "@/components/MenuIcon";
import NavEntryList from "@/components/navigation/NavEntryList";
import { useDismissibleDetails } from "@/components/navigation/useDismissibleDetails";
import SmartLink from "@/components/SmartLink";
import { isCurrentLink, type NavEntry, toTabs } from "@/lib/navigation";

const tabClassName = (isActive: boolean) =>
  `flex h-16 flex-col items-center justify-center gap-1 px-1 text-xs -outline-offset-2 ${isActive ? "type-menu-current text-primary" : "text-muted-foreground"}`;

const MoreTab = ({
  entries,
  pathname,
}: {
  entries: NavEntry[];
  pathname: string;
}) => {
  const detailsRef = useDismissibleDetails();
  return (
    <details ref={detailsRef}>
      <summary
        className={`${tabClassName(false)} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
      >
        <EllipsisHorizontalIcon aria-hidden="true" className="size-6" />
        More
      </summary>
      <ul className="absolute inset-x-0 bottom-full flex max-h-[70dvh] flex-col gap-1 overflow-y-auto border-t bg-background p-4 shadow-lg">
        <NavEntryList entries={entries} pathname={pathname} />
      </ul>
    </details>
  );
};

/** The menu as a bar of icons fixed to the bottom of small screens. */
const TabBar = ({ entries }: { entries: NavEntry[] }) => {
  const pathname = usePathname();
  const { tabs, overflow } = toTabs(entries);
  return (
    <nav
      aria-label="Main tabs"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background lg:hidden"
    >
      {/* Remounting on navigation closes "More" */}
      <ul className="type-menu flex" key={pathname}>
        {tabs.map((tab) => {
          const isActive = isCurrentLink(tab, pathname);
          return (
            <li className="min-w-0 flex-1" key={tab.key}>
              <SmartLink
                className={tabClassName(isActive)}
                isCurrentPage={isActive}
                to={tab.to}
              >
                <MenuIcon className="size-6" name={tab.icon ?? "document"} />
                <span className="w-full truncate text-center">{tab.label}</span>
              </SmartLink>
            </li>
          );
        })}
        {overflow.length > 0 ? (
          <li className="min-w-0 flex-1">
            <MoreTab entries={overflow} pathname={pathname} />
          </li>
        ) : null}
      </ul>
    </nav>
  );
};
export default TabBar;
