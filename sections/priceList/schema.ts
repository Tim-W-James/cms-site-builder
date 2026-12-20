import { TagIcon } from "@sanity/icons/Tag";
import { defineArrayMember, defineField, defineType } from "sanity";
import { headingField, introField, sharedFields } from "@/sections/fields";

export default defineType({
  name: "priceListSection",
  title: "Price list",
  description: "Items and their prices, e.g. a menu or list of treatments.",
  type: "object",
  icon: TagIcon,
  fields: [
    headingField('e.g. "Mains" or "Massage"'),
    introField(),
    defineField({
      name: "items",
      title: "Items",
      description:
        "Drag to reorder. For several groups, such as Starters and Mains, add a Price list for each.",
      type: "array",
      of: [
        defineArrayMember({
          name: "priceListItem",
          title: "Item",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "price",
              title: "Price",
              description: 'Any format, e.g. "$18" or "From $90".',
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 2,
            }),
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...sharedFields({ width: "narrow" }),
  ],
  preview: {
    select: { title: "heading", items: "items" },
    prepare: ({ title, items }) => ({
      title: title ?? "Price list",
      subtitle: `${Array.isArray(items) ? items.length : 0} items`,
    }),
  },
});
