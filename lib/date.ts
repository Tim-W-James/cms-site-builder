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
