"use client";

import { type ReactNode, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** A `<header>` marked with `data-scrolled` once the page leaves the top. */
const ScrollAwareHeader = ({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) => {
  const isScrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 0,
    () => false,
  );
  return (
    <header className={className} data-scrolled={isScrolled || undefined}>
      {children}
    </header>
  );
};
export default ScrollAwareHeader;
