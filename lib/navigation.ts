import { toPlacedContactLinks } from "@/lib/contactLinks";
import { type LinkTarget, type LinkValue, resolveLink } from "@/lib/link";
import type { MenuIconName } from "@/lib/menuIcons";
import type { Navigation } from "@/lib/sanity/queries";

export type NavLinkEntry = {
  key: string;
  label: string;
  icon: MenuIconName | null;
  to: LinkTarget;
};

export type NavEntry =
  | ({ kind: "link"; isButton: boolean; isOnRight: boolean } & NavLinkEntry)
  | {
      kind: "group";
      key: string;
      label: string;
      icon: MenuIconName | null;
      links: NavLinkEntry[];
    };

type NavLinkItem = {
  _key: string;
  label: string | null;
  icon: MenuIconName | null;
  link: LinkValue | null;
};

/** Resolves a labelled link, or nothing when it's incomplete. */
export const toLinkEntries = ({
  _key,
  label,
  icon,
  link,
}: NavLinkItem): NavLinkEntry[] => {
  const to = resolveLink(link);
  return to ? [{ key: _key, label: label ?? "Untitled", icon, to }] : [];
};

/**
 * Resolves menu items into links, dropping incomplete links and empty
 * dropdowns so a half-finished menu never renders broken entries.
 */
export const toNavEntries = ({
  items,
}: Pick<Navigation, "items">): NavEntry[] =>
  (items ?? []).flatMap((item): NavEntry[] => {
    if (item._type === "navLink") {
      return toLinkEntries(item).map((entry) => ({
        kind: "link",
        isButton: item.isButton ?? false,
        isOnRight: item.isOnRight ?? false,
        ...entry,
      }));
    }
    const links = (item.links ?? []).flatMap(toLinkEntries);
    return links.length > 0
      ? [
          {
            kind: "group",
            key: item._key,
            label: item.label ?? "Untitled",
            icon: item.icon,
            links,
          },
        ]
      : [];
  });

const contactIcons: ReadonlyMap<string, MenuIconName> = new Map([
  ["email", "envelope"],
  ["phone", "phone"],
  ["address", "marker"],
]);

/** The links above the menu, followed by the contact details placed there. */
export const toTopLinks = (
  { topLinks }: Pick<Navigation, "topLinks">,
  contactDetails: Parameters<typeof toPlacedContactLinks>[0],
): NavLinkEntry[] => [
  ...(topLinks ?? []).flatMap(toLinkEntries),
  ...toPlacedContactLinks(contactDetails, "top").map((link) => ({
    ...link,
    icon: contactIcons.get(link.key) ?? null,
  })),
];

/** Separates buttons and links set apart from the rest, for the split layout. */
export const toSplitMenu = (
  entries: NavEntry[],
): { main: NavEntry[]; right: NavEntry[] } => {
  const isRight = (entry: NavEntry) =>
    entry.kind === "link" && (entry.isButton || entry.isOnRight);
  return {
    main: entries.filter((entry) => !isRight(entry)),
    right: entries.filter(isRight),
  };
};

const maxTabs = 5;

/**
 * Splits the menu for a tab bar. Everything is a tab if it fits; otherwise the
 * last place is left for a "More" tab holding dropdowns and remaining links.
 */
export const toTabs = (
  entries: NavEntry[],
): { tabs: NavLinkEntry[]; overflow: NavEntry[] } => {
  const links = entries.filter((entry) => entry.kind === "link");
  if (links.length === entries.length && links.length <= maxTabs) {
    return { tabs: links, overflow: [] };
  }
  const tabs = links.slice(0, maxTabs - 1);
  const tabKeys = new Set(tabs.map(({ key }) => key));
  return { tabs, overflow: entries.filter(({ key }) => !tabKeys.has(key)) };
};

export const isCurrentLink = ({ to }: NavLinkEntry, pathname: string) =>
  to.kind === "internal" && to.href === pathname;
