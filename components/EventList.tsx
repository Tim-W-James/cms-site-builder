"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { toIsoDate } from "@/lib/date";
import { splitEvents } from "@/lib/events";

type EventItem = {
  key: string;
  startsOn: string;
  endsOn?: string | null;
  when: ReactNode;
  title: ReactNode;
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

const EventSummary = ({
  event: { when, title, details },
  heading: Heading,
}: {
  event: EventItem;
  heading: "h2" | "h3" | "h4";
}) => (
  <>
    <p className="text-muted-foreground text-sm">{when}</p>
    <Heading className="type-subheading mt-1">{title}</Heading>
    {details}
  </>
);

/** Upcoming events, then past ones, by the visitor's own date. */
const EventList = ({
  events,
  renderedOn,
  isPastHidden,
  heading: Heading,
}: {
  events: EventItem[];
  /** The date used until the browser takes over. */
  renderedOn: string;
  isPastHidden: boolean;
  /** The level that follows the heading above the list. */
  heading: "h2" | "h3";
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
          {upcoming.map((event) => (
            <li className="py-6" key={event.key}>
              <EventSummary event={event} heading={Heading} />
              {event.actions}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">No upcoming events.</p>
      )}
      {past.length > 0 && !isPastHidden ? (
        <>
          <Heading className="type-subheading mt-10 mb-4">Past events</Heading>
          <ul className={listClassName}>
            {past.map((event) => (
              <li className="py-6" key={event.key}>
                <EventSummary
                  event={event}
                  heading={Heading === "h2" ? "h3" : "h4"}
                />
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  );
};
export default EventList;
