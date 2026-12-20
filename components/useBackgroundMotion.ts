"use client";

import { useState, useSyncExternalStore } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Whether a moving background should play: yes, unless the visitor's device
 * asks for less movement, until they choose for themselves.
 */
export const useBackgroundMotion = () => {
  const [choice, setChoice] = useState<boolean | null>(null);
  const isMotionWelcome = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  return [choice ?? isMotionWelcome, setChoice] as const;
};
