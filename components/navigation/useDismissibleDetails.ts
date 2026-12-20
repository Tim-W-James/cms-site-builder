import { useEffect, useRef } from "react";

/**
 * Closes a `<details>` on outside clicks, Escape, tabbing past it and
 * following one of its links, like a native menu.
 */
export const useDismissibleDetails = () => {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnLeaving = (event: Event) => {
      const details = detailsRef.current;
      if (
        details?.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      ) {
        details.open = false;
      }
    };
    const closeOnLinkClick = (event: MouseEvent) => {
      const details = detailsRef.current;
      if (
        details?.open &&
        event.target instanceof Element &&
        details.contains(event.target.closest("a"))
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
    document.addEventListener("pointerdown", closeOnLeaving);
    document.addEventListener("focusin", closeOnLeaving);
    document.addEventListener("click", closeOnLinkClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnLeaving);
      document.removeEventListener("focusin", closeOnLeaving);
      document.removeEventListener("click", closeOnLinkClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return detailsRef;
};
