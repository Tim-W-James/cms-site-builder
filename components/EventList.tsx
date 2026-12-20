"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { toIsoDate } from "@/lib/date";
import { splitEvents } from "@/lib/events";

type EventItem = {
  key: string;
  startsOn: string;
  endsOn?: string | null;
  details: ReactNode;
  /** Only shown until the event has finished, e.g. a button to buy tickets. */
  actions: ReactNode;
};

const dayCheckInterval = 60_000;

/** Rechecks the date while the page is open. */
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, dayCheckInterval);
  return () => clearInterval(timer);
};

const listClassName = "divide-y border-y";

/** Upcoming events, then past ones, by the visitor's own date. */
const EventList = ({
  events,
  renderedOn,
  isPastHidden,
}: {
  events: EventItem[];
  /** The date used until the browser takes over. */
  renderedOn: string;
  isPastHidden: boolean;
}) => {
  const today = useSyncExternalStore(
    subscribe,
    () => toIsoDate(new Date()),
    () => renderedOn,
  );
  const { upcoming, past } = splitEvents(events, today);
  return (
    <>
      {upcoming.length > 0 ? (
        <ul className={listClassName}>
          {upcoming.map(({ key, details, actions }) => (
            <li className="py-6" key={key}>
              {details}
              {actions}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">No upcoming events.</p>
      )}
      {past.length > 0 && !isPastHidden ? (
        <>
          <h3 className="type-subheading mt-10 mb-4">Past events</h3>
          <ul className={listClassName}>
            {past.map(({ key, details }) => (
              <li className="py-6" key={key}>
                {details}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  );
};
export default EventList;
