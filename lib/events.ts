/** Dates as `YYYY-MM-DD`, which sort and compare as text. */
type EventDates = { startsOn: string; endsOn?: string | null };

const lastDay = ({ startsOn, endsOn }: EventDates) =>
  endsOn && endsOn > startsOn ? endsOn : startsOn;

/**
 * Separates events still to come or under way, soonest first, from those that
 * have finished, latest first. An event counts as past the day after it ends.
 */
export const splitEvents = <Event extends EventDates>(
  events: Event[],
  today: string,
): { upcoming: Event[]; past: Event[] } => ({
  upcoming: events
    .filter((event) => lastDay(event) >= today)
    .toSorted((a, b) => a.startsOn.localeCompare(b.startsOn)),
  past: events
    .filter((event) => lastDay(event) < today)
    .toSorted((a, b) => lastDay(b).localeCompare(lastDay(a))),
});
