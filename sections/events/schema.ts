import { CalendarIcon } from "@sanity/icons/Calendar";
import { defineArrayMember, defineField, defineType } from "sanity";
import { formatDateRange } from "@/lib/date";
import {
  buttonsField,
  headingField,
  introField,
  sharedFields,
} from "@/sections/fields";

export default defineType({
  name: "eventsSection",
  title: "Events",
  description:
    "Dated events, e.g. exhibitions, screenings or performances. Past ones move down by themselves.",
  type: "object",
  icon: CalendarIcon,
  fields: [
    headingField('e.g. "Exhibitions" or "Upcoming shows"'),
    introField(),
    defineField({
      name: "events",
      title: "Events",
      description:
        "Add them in any order. The next event is shown first, and each one moves to Past events the day after it ends.",
      type: "array",
      of: [
        defineArrayMember({
          name: "event",
          title: "Event",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "startsOn",
              title: "Date",
              description: "The first day, if it runs for several.",
              type: "date",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "endsOn",
              title: "Last day",
              description: "Leave blank if it's on one day only.",
              type: "date",
              validation: (rule) =>
                rule
                  .min(rule.valueOfField("startsOn"))
                  .error("Choose a day on or after the first day."),
            }),
            defineField({
              name: "time",
              title: "Time",
              description:
                'Optional. Any format, e.g. "7 pm" or "Tuesday to Sunday, 10 am – 5 pm".',
              type: "string",
            }),
            defineField({
              name: "venue",
              title: "Venue",
              description: 'e.g. "Acme Gallery, Sydney"',
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
            defineField({
              ...buttonsField(),
              description:
                "Optional, e.g. Book tickets. Removed once the event is over.",
            }),
          ],
          preview: {
            select: {
              title: "title",
              startsOn: "startsOn",
              endsOn: "endsOn",
              venue: "venue",
            },
            prepare: ({ title, startsOn, endsOn, venue }) => ({
              title,
              subtitle: [
                startsOn ? formatDateRange(startsOn, endsOn) : "No date yet",
                venue,
              ]
                .filter(Boolean)
                .join(" · "),
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "isPastHidden",
      title: "Hide past events",
      type: "boolean",
      initialValue: false,
    }),
    ...sharedFields({ width: "narrow" }),
  ],
  preview: {
    select: { title: "heading", events: "events" },
    prepare: ({ title, events }) => ({
      title: title ?? "Events",
      subtitle: `${Array.isArray(events) ? events.length : 0} events`,
    }),
  },
});
