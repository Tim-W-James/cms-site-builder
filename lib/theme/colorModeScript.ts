export const colorModeStorageKey = "color-mode";

/**
 * Applies the light or dark mode a visitor chose earlier before the first
 * paint, which the statically rendered HTML can't know. It overrides the
 * `data-color-mode` the server sets on `<html>` from the theme.
 */
export const colorModeScript = `(() => {
  let mode = null;
  try { mode = localStorage.getItem("${colorModeStorageKey}"); } catch {}
  if (mode === "light" || mode === "dark") {
    document.documentElement.dataset.colorMode = mode;
  }
})()`;
