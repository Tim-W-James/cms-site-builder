import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";
import { socialPlatforms } from "@/lib/socialPlatforms";
import { searchUpdateNote } from "@/schemas/objects/seo";

export default defineType({
  name: "settings",
  title: "Settings",
  description: "Your website's name, logo, contact details and defaults.",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "branding", title: "Branding" },
    { name: "contact", title: "Contact & social" },
    { name: "seo", title: "Search & sharing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Website name",
      description:
        "Shown in the browser tab, in search results, and in the menu when there's no logo.",
      type: "string",
      group: "general",
      placeholder: "Jane Smith Photography",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "footerText",
      title: "Footer text",
      description:
        "Shown at the bottom of every page, after the copyright notice.",
      type: "string",
      group: "general",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      description:
        "Shown in the menu instead of the website name. A wide image with a transparent background works best.",
      type: "image",
      group: "branding",
    }),
    defineField({
      name: "email",
      title: "Email address",
      description: "Shown at the bottom of every page.",
      type: "email",
      group: "contact",
    }),
    defineField({
      name: "phone",
      title: "Phone number",
      description:
        "Shown at the bottom of every page. Include the country code, e.g. +61 2 1234 5678.",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "socialLinks",
      title: "Social media",
      description: "Links to your profiles, shown at the bottom of every page.",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          name: "socialLink",
          title: "Profile",
          type: "object",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: { list: [...socialPlatforms] },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "Profile address",
              description: "The full address, starting with https://",
              type: "url",
              validation: (rule) =>
                rule.required().uri({ scheme: ["http", "https"] }),
            }),
          ],
          preview: { select: { title: "platform", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "description",
      title: "Website description",
      description: `A one or two sentence summary of your website, shown in search results for the home page and for pages without their own description. ${searchUpdateNote}`,
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => [
        rule.required(),
        rule
          .max(160)
          .warning(
            "Descriptions over 160 characters are usually cut off by Google.",
          ),
      ],
    }),
    defineField({
      name: "shareImage",
      title: "Default share image",
      description:
        "Shown when a page without its own share image is shared on social media. Leave blank to use a generated image with the page title.",
      type: "image",
      group: "seo",
      options: { hotspot: true },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Settings" }),
  },
});
