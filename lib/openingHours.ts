export const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type OpeningHours = {
  _key: string;
  days?: readonly string[] | null;
  opens?: string | null;
  closes?: string | null;
};

type CompleteOpeningHours = {
  _key: string;
  days: readonly string[];
  opens: string;
  closes: string;
};

const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/u;
const hoursPerHalfDay = 12;
const minRangeLength = 3;

/** Whether a value is a 24-hour time, e.g. 09:00. */
export const isTime = (value: string) => timePattern.test(value);

/** Drops half-finished entries, so they never reach visitors. */
export const completeOpeningHours = (
  openingHours: OpeningHours[] | null | undefined,
): CompleteOpeningHours[] =>
  (openingHours ?? []).flatMap(({ _key, days, opens, closes }) =>
    days?.length && opens && closes && isTime(opens) && isTime(closes)
      ? [{ _key, days, opens, closes }]
      : [],
  );

/** A 24-hour time as "9 am" or "5:30 pm". */
const formatTime = (time: string) => {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  const hour = hours % hoursPerHalfDay || hoursPerHalfDay;
  const suffix = hours < hoursPerHalfDay ? "am" : "pm";
  return minutes > 0
    ? `${hour}:${String(minutes).padStart(2, "0")} ${suffix}`
    : `${hour} ${suffix}`;
};

/** Days in week order, with three or more in a row as a range. */
const formatDays = (days: readonly string[]) => {
  // Closed days become gaps that separate the runs
  const runs = daysOfWeek
    .map((day) => (days.includes(day) ? day : "|"))
    .join(" ")
    .split("|")
    .map((run) => run.split(" ").filter(Boolean));
  return runs
    .flatMap((run) =>
      run.length >= minRangeLength ? [`${run[0]} – ${run.at(-1)}`] : run,
    )
    .join(", ");
};

/** Opening hours as text, e.g. "Monday – Friday" and "9 am – 5 pm". */
export const formatOpeningHours = (
  openingHours: OpeningHours[] | null | undefined,
) =>
  completeOpeningHours(openingHours).map(({ _key, days, opens, closes }) => ({
    key: _key,
    days: formatDays(days),
    hours: `${formatTime(opens)} – ${formatTime(closes)}`,
  }));
