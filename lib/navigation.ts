import { type LinkTarget, type LinkValue, resolveLink } from "@/lib/link";
import type { Navigation } from "@/lib/sanity/queries";

export type NavLinkEntry = { key: string; label: string; to: LinkTarget };

export type NavEntry =
  | ({ kind: "link" } & NavLinkEntry)
  | { kind: "group"; key: string; label: string; links: NavLinkEntry[] };

type NavLinkItem = {
  _key: string;
  label: string | null;
  link: LinkValue | null;
};

const toLinkEntries = ({ _key, label, link }: NavLinkItem): NavLinkEntry[] => {
  const to = resolveLink(link);
  return to ? [{ key: _key, label: label ?? "Untitled", to }] : [];
};

/**
 * Resolves menu items into links, dropping incomplete links and empty
 * dropdowns so a half-finished menu never renders broken entries.
 */
export const toNavEntries = ({ items }: Navigation): NavEntry[] =>
  (items ?? []).flatMap((item): NavEntry[] => {
    if (item._type === "navLink") {
      return toLinkEntries(item).map((entry) => ({ kind: "link", ...entry }));
    }
    const links = (item.links ?? []).flatMap(toLinkEntries);
    return links.length > 0
      ? [
          {
            kind: "group",
            key: item._key,
            label: item.label ?? "Untitled",
            links,
          },
        ]
      : [];
  });
