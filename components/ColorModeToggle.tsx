"use client";

import { MoonIcon } from "@sanity/icons/Moon";
import { SunIcon } from "@sanity/icons/Sun";
import { colorModeStorageKey } from "@/lib/theme/colorModeScript";

const isDarkShown = () => {
  const { colorMode } = document.documentElement.dataset;
  return colorMode === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : colorMode === "dark";
};

const switchColorMode = () => {
  const mode = isDarkShown() ? "light" : "dark";
  document.documentElement.dataset.colorMode = mode;
  try {
    window.localStorage.setItem(colorModeStorageKey, mode);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded
  }
};

/**
 * Switches between light and dark mode, remembering the choice. The mode is
 * kept on `<html>` rather than in React state, as it's set before React loads.
 */
const ColorModeToggle = ({ className }: { className: string }) => (
  <button
    className={`rounded-md p-2 hover:bg-muted ${className}`}
    onClick={switchColorMode}
    type="button"
  >
    <span className="sr-only dark:hidden">Switch to dark mode</span>
    <span className="sr-only hidden dark:block">Switch to light mode</span>
    <MoonIcon aria-hidden="true" className="size-6 dark:hidden" />
    <SunIcon aria-hidden="true" className="hidden size-6 dark:block" />
  </button>
);
export default ColorModeToggle;
