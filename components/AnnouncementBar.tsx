"use client";

import { CloseIcon } from "@sanity/icons/Close";
import { type ReactNode, useState, useSyncExternalStore } from "react";
import InlineScript from "@/components/InlineScript";
import {
  type AnnouncementSchedule,
  announcementElementId,
  announcementScript,
  dismissedAnnouncementKey,
  isWithinSchedule,
} from "@/lib/announcement";
import { focusMainContent } from "@/lib/mainContent";

const scheduleCheckInterval = 60_000;

/** Rechecks the schedule while the page is open. */
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, scheduleCheckInterval);
  window.addEventListener("storage", onChange);
  return () => {
    clearInterval(timer);
    window.removeEventListener("storage", onChange);
  };
};

const readDismissedId = () => {
  try {
    return window.localStorage.getItem(dismissedAnnouncementKey);
  } catch {
    // Storage can be blocked, e.g. by browser privacy settings
    return null;
  }
};

const storeDismissedId = (id: string) => {
  try {
    window.localStorage.setItem(dismissedAnnouncementKey, id);
  } catch {
    // The announcement stays closed until the page is reloaded
  }
};

/**
 * Shows its content while scheduled, until the visitor closes it. Previews
 * ignore the schedule, and closing one lasts only until the page reloads.
 */
const AnnouncementBar = ({
  startsAt,
  endsAt,
  dismissalId,
  isPreview,
  className,
  children,
}: AnnouncementSchedule & {
  /** Identifies this version once closed; omit if it can't be closed. */
  dismissalId?: string;
  isPreview: boolean;
  className: string;
  children: ReactNode;
}) => {
  const [closedId, setClosedId] = useState<string | null>(null);
  const isShown = useSyncExternalStore(
    subscribe,
    () =>
      isPreview ||
      (isWithinSchedule({ startsAt, endsAt }, Date.now()) &&
        !(dismissalId && readDismissedId() === dismissalId)),
    // The inline script hides it before the first paint if it shouldn't show
    () => true,
  );
  if (!isShown || (dismissalId && closedId === dismissalId)) {
    return null;
  }

  return (
    <>
      <aside
        aria-label="Announcement"
        className={className}
        data-dismissal-id={dismissalId}
        data-ends-at={endsAt ?? undefined}
        data-starts-at={startsAt ?? undefined}
        id={announcementElementId}
        suppressHydrationWarning
      >
        <div className="frame-container flex items-center gap-3 py-2 text-sm">
          {/* Padded to match the button, so the text is centred on the page */}
          <p className={`grow text-center ${dismissalId ? "pl-10" : ""}`}>
            {children}
          </p>
          {dismissalId ? (
            <button
              className="rounded-md p-1 hover:bg-muted"
              onClick={() => {
                if (!isPreview) {
                  storeDismissedId(dismissalId);
                }
                setClosedId(dismissalId);
                // The focused button is about to be removed
                focusMainContent();
              }}
              type="button"
            >
              <span className="sr-only">Close announcement</span>
              <CloseIcon aria-hidden="true" className="size-5" />
            </button>
          ) : null}
        </div>
      </aside>
      {isPreview ? null : <InlineScript script={announcementScript} />}
    </>
  );
};
export default AnnouncementBar;
