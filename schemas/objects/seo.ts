import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "sanity";
import { isAdvancedMode } from "@/plugins/advancedMode";
import SeoInput from "@/schemas/fields/SeoInput";

/** Shared expectation-setting copy: edits are live immediately, search results are not. */
export const searchUpdateNote =
  "Your website updates as soon as you publish, but search engines like Google only pick up changes the next time they visit, which can take days to weeks.";

export default defineType({
  name: "seo",
  title: "Search & sharing",
  type: "object",
  icon: SearchIcon,
  options: { collapsible: false },
  components: { input: SeoInput },
  fields: [
    defineField({
      name: "title",
      title: "Search result title",
      description: `Leave blank to use the page title. Shown as the link in search results and the browser tab. ${searchUpdateNote}`,
      type: "string",
      validation: (rule) =>
        rule
          .max(60)
          .warning("Titles over 60 characters are usually cut off by Google."),
    }),
    defineField({
      name: "description",
      title: "Search result description",
      description: `A one or two sentence summary shown under the title in search results and when the page is shared. Google may show different text if it thinks it matches a search better. ${searchUpdateNote}`,
      type: "text",
      rows: 3,
      validation: (rule) => [
        rule
          .max(160)
          .warning(
            "Descriptions over 160 characters are usually cut off by Google.",
          ),
        rule
          .required()
          .warning(
            "Add a description so search engines don't have to guess what this page is about.",
          ),
      ],
    }),
    defineField({
      name: "image",
      title: "Share image",
      description:
        "Shown when the page is shared on social media or in messaging apps. Leave blank to use a generated image with the page title. Sites like LinkedIn and Facebook keep old previews for a few days after a change.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      description:
        "Asks search engines not to list this page. Pages already listed can take weeks to disappear. Visitors with the link can still open it.",
      type: "boolean",
      initialValue: false,
      // Stays visible once switched on, so editors can see why a page isn't in search results
      hidden: ({ value }) => !(value || isAdvancedMode()),
    }),
  ],
});
