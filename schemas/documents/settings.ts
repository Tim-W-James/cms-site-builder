import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";
import { socialPlatforms } from "@/lib/socialPlatforms";
import { hiddenUnlessAdvanced, isAdvancedMode } from "@/plugins/advancedMode";
import {
  addressField,
  openingHoursField,
  placementField,
} from "@/schemas/fields/contactFields";
import { navLink } from "@/schemas/objects/navLink";
import { searchUpdateNote } from "@/schemas/objects/seo";

export default defineType({
  name: "settings",
  title: "Settings",
  description: "Your website's name, contact details and defaults.",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "general", title: "General", default: true },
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
      name: "language",
      title: "Language",
      description:
        "The language your website is written in, used by browsers, screen readers and search engines.",
      type: "string",
      group: "general",
      options: {
        list: [
          { title: "English", value: "en" },
          { title: "English (Australia)", value: "en-AU" },
          { title: "English (United Kingdom)", value: "en-GB" },
          { title: "English (United States)", value: "en-US" },
          { title: "English (New Zealand)", value: "en-NZ" },
        ],
      },
      initialValue: "en",
      hidden: hiddenUnlessAdvanced,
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
      name: "footerLinks",
      title: "Footer links",
      description:
        "Shown at the bottom of every page, e.g. your privacy policy or terms. Create the page first, then add a link to it here.",
      type: "array",
      group: "general",
      of: [navLink],
    }),
    defineField({
      name: "isFooterHidden",
      title: "Hide the footer",
      description:
        "Removes the copyright notice, footer text and links, contact details and social media links from the bottom of every page.",
      type: "boolean",
      group: "general",
      initialValue: false,
    }),
    defineField({
      name: "isFooterSticky",
      title: "Keep the footer visible while scrolling",
      description:
        "The footer stays at the bottom of the screen on long pages. On phones and small tablets it stays at the end of the page instead, to leave room for your content.",
      type: "boolean",
      group: "general",
      initialValue: false,
      hidden: ({ document }) => document?.isFooterHidden === true,
    }),
    defineField({
      name: "email",
      title: "Email address",
      description:
        "Contact details sections always show it. Choose below where else it goes.",
      type: "email",
      group: "contact",
    }),
    placementField("emailPlacement", "Show the email address in", "contact"),
    defineField({
      name: "phone",
      title: "Phone number",
      description: "Include the country code, e.g. +61 2 1234 5678.",
      type: "string",
      group: "contact",
    }),
    placementField("phonePlacement", "Show the phone number in", "contact"),
    addressField("contact"),
    placementField("addressPlacement", "Show the address in", "contact"),
    openingHoursField("contact"),
    defineField({
      name: "socialLinks",
      title: "Social media",
      description:
        "Links to your profiles. Each one can go in the footer, above the menu or both.",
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
              name: "label",
              title: "Name",
              description: 'The text visitors see, e.g. "My podcast".',
              type: "string",
              hidden: ({ parent }) => parent?.platform !== "website",
              validation: (rule) =>
                rule.custom((value, { parent }) =>
                  !value &&
                  typeof parent === "object" &&
                  parent !== null &&
                  "platform" in parent &&
                  parent.platform === "website"
                    ? "Add the text visitors will see."
                    : true,
                ),
            }),
            defineField({
              name: "url",
              title: "Profile address",
              description:
                "The full address, starting with https://. For WhatsApp, use https://wa.me/ followed by your number with its country code and no spaces, e.g. https://wa.me/61412345678",
              type: "url",
              validation: (rule) =>
                rule.required().uri({ scheme: ["http", "https"] }),
            }),
            placementField("placement", "Show in"),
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
      name: "ownerType",
      title: "This website is about",
      description:
        "Helps search engines show the right details about who's behind the website. Choose a local business if customers visit you, then add your address and opening hours under Contact & social.",
      type: "string",
      group: "seo",
      options: {
        list: [
          { title: "A person", value: "person" },
          { title: "A business or organisation", value: "organization" },
          {
            title: "A local business that customers visit",
            value: "localBusiness",
          },
        ],
        layout: "radio",
      },
      initialValue: "person",
    }),
    defineField({
      name: "ownerName",
      title: "Your name or business name",
      description: "Leave blank if it's the same as the website name.",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "googleSiteVerification",
      title: "Google Search Console verification",
      description:
        "Proves to Google Search Console that you own this website. Choose the HTML tag method in Search Console, then paste the whole tag or just the code here and publish.",
      type: "string",
      group: "seo",
      // Stays visible once set, so editors can see it's configured
      hidden: ({ value }) => !(value || isAdvancedMode()),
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
