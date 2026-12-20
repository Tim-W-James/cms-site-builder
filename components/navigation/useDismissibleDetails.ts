import { useEffect, useRef } from "react";

/**
 * Closes a `<details>` on outside clicks, Escape and following one of its
 * links, like a native menu.
 */
export const useDismissibleDetails = () => {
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
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("click", closeOnLinkClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("click", closeOnLinkClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return detailsRef;
};
