const longDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

/**
 * A `YYYY-MM-DD` date as "1 March 2026". Formatted in UTC, which is how
 * date-only strings are parsed, so the day never shifts by time zone.
 */
export const formatDate = (isoDate: string | null | undefined) =>
  isoDate ? longDate.format(new Date(isoDate)) : undefined;

/** A start and optional end date, e.g. "1 – 3 March 2026" or "1 March 2026". */
export const formatDateRange = (startsOn: string, endsOn?: string | null) =>
  endsOn && endsOn > startsOn
    ? longDate.formatRange(new Date(startsOn), new Date(endsOn))
    : longDate.format(new Date(startsOn));

/** The date in the local time zone as `YYYY-MM-DD`. */
export const toIsoDate = (date: Date) =>
  [
    String(date.getFullYear()),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
