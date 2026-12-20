"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { focusMainContent, linkedSection } from "@/lib/mainContent";

/** Moves focus to a section by its link name; `false` if it can't take focus. */
const focusSection = (id: string) => {
  const section = id ? document.getElementById(id) : null;
  section?.focus({ preventScroll: true });
  return section !== null && document.activeElement === section;
};

/** Links within a page don't change the pathname, so they're handled as they're followed. */
const followSectionLink = (event: MouseEvent) => {
  const isNewTab = event.ctrlKey || event.metaKey || event.shiftKey;
  const link =
    event.target instanceof Element ? event.target.closest("a") : null;
  const section =
    link && !isNewTab ? linkedSection(link, window.location) : undefined;
  if (section) {
    focusSection(section);
  }
};

/**
 * Moves focus to the new content after following a link, as a full page load
 * would. Next.js announces the new page's title to screen readers but leaves
 * focus where it was, which may no longer exist.
 */
const RouteFocus = () => {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }
    previousPathname.current = pathname;
    // The Studio also navigates its preview, which shouldn't interrupt typing
    if (document.hasFocus() && !focusSection(window.location.hash.slice(1))) {
      focusMainContent();
    }
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", followSectionLink);
    return () => document.removeEventListener("click", followSectionLink);
  }, []);

  return null;
};
export default RouteFocus;
