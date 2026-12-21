import { stegaClean } from "next-sanity";
import ButtonGroup from "@/components/ButtonGroup";
import EventList from "@/components/EventList";
import { formatDateRange } from "@/lib/date";
import { fetchToday } from "@/lib/today";
import { headingLinkId } from "@/sections/headingLinkId";
import { itemHeading } from "@/sections/itemHeading";
import SectionHeading from "@/sections/SectionHeading";
import SectionShell from "@/sections/SectionShell";
import type { SectionProps } from "@/sections/types";

const EventsSection = async ({ section }: SectionProps<"eventsSection">) => {
  const today = await fetchToday();
  const events = (section.events ?? []).flatMap((event) => {
    const startsOn = stegaClean(event.startsOn);
    const endsOn = stegaClean(event.endsOn);
    return startsOn
      ? [
          {
            key: event._key,
            startsOn,
            endsOn,
            when: (
              <>
                {formatDateRange(startsOn, endsOn)}
                {event.time ? <> · {event.time}</> : null}
              </>
            ),
            title: event.title,
            details: (
              <>
                {event.venue ? <p>{event.venue}</p> : null}
                {event.description ? (
                  <p className="mt-2 whitespace-pre-line text-muted-foreground">
                    {event.description}
                  </p>
                ) : null}
              </>
            ),
            actions: <ButtonGroup buttons={event.buttons} className="mt-4" />,
          },
        ]
      : [];
  });
  return (
    <SectionShell style={section.style}>
      <SectionHeading
        heading={section.heading}
        intro={section.intro}
        linkId={headingLinkId(section)}
      />
      <EventList
        events={events}
        heading={itemHeading(section.heading)}
        isPastHidden={section.isPastHidden ?? false}
        renderedOn={today}
      />
    </SectionShell>
  );
};
export default EventsSection;
