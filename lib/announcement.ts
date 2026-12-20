export type AnnouncementSchedule = {
  startsAt: string | null;
  endsAt: string | null;
};

export const announcementElementId = "announcement";
export const dismissedAnnouncementKey = "announcement-dismissed";

/** Whether `now` (epoch milliseconds) falls between the optional start and end. */
export const isWithinSchedule = (
  { startsAt, endsAt }: AnnouncementSchedule,
  now: number,
) =>
  (!startsAt || now >= Date.parse(startsAt)) &&
  (!endsAt || now < Date.parse(endsAt));

/**
 * Hides the announcement before the first paint when it's outside its
 * schedule or was closed earlier, which the statically rendered HTML can't
 * know. It repeats `isWithinSchedule` because it runs before any module loads.
 * Values are read from data attributes, so no content is placed in the script.
 */
export const announcementScript = `(() => {
  const element = document.getElementById("${announcementElementId}");
  if (!element) return;
  const { startsAt, endsAt, dismissalId } = element.dataset;
  const now = Date.now();
  let dismissed = null;
  try { dismissed = localStorage.getItem("${dismissedAnnouncementKey}"); } catch {}
  element.hidden =
    Boolean(startsAt && now < Date.parse(startsAt)) ||
    Boolean(endsAt && now >= Date.parse(endsAt)) ||
    Boolean(dismissalId && dismissed === dismissalId);
})()`;
