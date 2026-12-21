import { defineArrayMember, defineField } from "sanity";
import {
  contactPlacements,
  defaultContactPlacement,
} from "@/lib/contactPlacement";
import {
  daysOfWeek,
  formatOpeningHours,
  isTime,
  type OpeningHours,
} from "@/lib/openingHours";

const timeField = (name: string, title: string, placeholder: string) =>
  defineField({
    name,
    title,
    description: `24-hour time, e.g. ${placeholder}.`,
    type: "string",
    placeholder,
    validation: (rule) =>
      rule
        .required()
        .custom((value) =>
          !value || isTime(value)
            ? true
            : "Use 24-hour time with four digits, e.g. 09:00 or 17:30.",
        ),
  });

/** Where a contact detail or profile appears around every page. */
export const placementField = (name: string, title: string, group?: string) =>
  defineField({
    name,
    title,
    type: "string",
    group,
    options: {
      list: [...contactPlacements],
      layout: "radio",
      direction: "horizontal",
    },
    initialValue: defaultContactPlacement,
  });

/** A postal address, split up so search engines can read it. */
export const addressField = (group: string) =>
  defineField({
    name: "address",
    title: "Address",
    description:
      "Optional. Shown with your other contact details, with a link to a map. Leave blank if visitors don't come to you.",
    type: "object",
    group,
    options: { collapsible: true, collapsed: true },
    fields: [
      defineField({ name: "street", title: "Street address", type: "string" }),
      defineField({ name: "city", title: "Suburb or city", type: "string" }),
      defineField({ name: "state", title: "State or region", type: "string" }),
      defineField({ name: "postcode", title: "Postcode", type: "string" }),
      defineField({ name: "country", title: "Country", type: "string" }),
    ],
  });

/** Opening hours, as days that share the same times. */
export const openingHoursField = (group: string) =>
  defineField({
    name: "openingHours",
    title: "Opening hours",
    description:
      "Optional. Shown in Contact details sections. Add an entry for each set of days with the same hours, and leave out days you're closed. For a lunch break, add two entries.",
    type: "array",
    group,
    of: [
      defineArrayMember({
        name: "openingHoursEntry",
        title: "Hours",
        type: "object",
        fields: [
          defineField({
            name: "days",
            title: "Days",
            type: "array",
            of: [defineArrayMember({ type: "string" })],
            options: { list: [...daysOfWeek], layout: "grid" },
            validation: (rule) => rule.required().min(1),
          }),
          timeField("opens", "Opens", "09:00"),
          timeField("closes", "Closes", "17:00"),
        ],
        preview: {
          select: { days: "days", opens: "opens", closes: "closes" },
          prepare: (entry: Omit<OpeningHours, "_key">) => {
            const [hours] = formatOpeningHours([{ _key: "", ...entry }]);
            return {
              title: hours?.days ?? "Unfinished hours",
              subtitle: hours?.hours,
            };
          },
        },
      }),
    ],
  });
