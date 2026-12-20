import { CreditCardIcon } from "@sanity/icons/CreditCard";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  buttonsField,
  headingField,
  introField,
  sharedFields,
} from "@/sections/fields";

export default defineType({
  name: "pricingSection",
  title: "Packages",
  description:
    "Packages or plans side by side, each with a price and what's included.",
  type: "object",
  icon: CreditCardIcon,
  fields: [
    headingField(),
    introField(),
    defineField({
      name: "plans",
      title: "Packages",
      type: "array",
      of: [
        defineArrayMember({
          name: "plan",
          title: "Package",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              description: 'e.g. "Half-day wedding"',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "badge",
              title: "Highlight",
              description:
                'Optional. Makes this package stand out with a short label, e.g. "Most popular". Works best on one package only.',
              type: "string",
            }),
            defineField({
              name: "price",
              title: "Price",
              description: 'Any format, e.g. "$250", "From $90" or "Free".',
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "period",
              title: "Price details",
              description:
                'Optional small text beside the price, e.g. "per month" or "incl. GST".',
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "features",
              title: "What's included",
              description: "One item per line, shown with ticks.",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            buttonsField(),
          ],
          preview: {
            select: { title: "name", price: "price", period: "period" },
            prepare: ({ title, price, period }) => ({
              title,
              subtitle: [price, period].filter(Boolean).join(" "),
            }),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields(),
  ],
  preview: {
    select: { title: "heading", plans: "plans" },
    prepare: ({ title, plans }) => ({
      title: title ?? "Packages",
      subtitle: `${Array.isArray(plans) ? plans.length : 0} packages`,
    }),
  },
});
