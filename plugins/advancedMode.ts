/**
 * Per-user "advanced mode" for the Studio, remembered in this browser.
 * It only declutters the Studio for non-technical editors; it is not a
 * security boundary, and permissions are unchanged.
 */

const storageKey = "cms-site-builder:advanced-mode";

/** Whether advanced Studio features are shown. False outside the browser. */
export const isAdvancedMode = () => {
  // Node 24 has an experimental `localStorage` that warns when read on the server
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return window.localStorage.getItem(storageKey) === "true";
  } catch {
    // Storage can be blocked, e.g. by browser privacy settings
    return false;
  }
};

/**
 * Turns advanced mode on or off, then reloads the Studio so tools, workspace
 * features and fields are rebuilt with the new setting.
 */
export const setAdvancedMode = (isEnabled: boolean) => {
  try {
    window.localStorage.setItem(storageKey, String(isEnabled));
  } catch {
    return;
  }
  window.location.reload();
};

/** A `hidden` callback for fields only advanced users should see. */
export const hiddenUnlessAdvanced = () => !isAdvancedMode();
