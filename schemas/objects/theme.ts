import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType } from "sanity";
import { colourOptions } from "@/lib/theme/colourOptions";
import { isHexColour } from "@/lib/theme/contrast";
import { themeContrastWarnings } from "@/lib/theme/contrastChecks";
import { fontOptions } from "@/lib/theme/fontOptions";
import { themePresets } from "@/lib/theme/presets";
import {
  colorModes,
  defaultTheme,
  isModeUsed,
  resolveTheme,
} from "@/lib/theme/resolveTheme";
import { textRoles } from "@/lib/theme/textStyles";
import ColorInput from "@/schemas/fields/ColorInput";
import ThemeInput from "@/schemas/fields/ThemeInput";
import ThemePresetInput from "@/schemas/fields/ThemePresetInput";
import { textStyleFields } from "@/schemas/fields/textStyleFields";

const colourFields = (fieldset?: string) =>
  colourOptions.map(({ field, title, description }) =>
    defineField({
      name: field,
      title,
      description,
      type: "string",
      fieldset,
      placeholder: "#1d4ed8",
      components: { input: ColorInput },
      validation: (rule) =>
        rule.custom((value) =>
          !value || isHexColour(value)
            ? true
            : "Use a six-digit colour code starting with #, e.g. #1d4ed8.",
        ),
    }),
  );

const fontField = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: "Leave blank to use the theme's font.",
    type: "string",
    fieldset: "typography",
    options: {
      list: fontOptions.map(({ title, value }) => ({ title, value })),
    },
  });

export default defineType({
  name: "theme",
  title: "Theme",
  type: "object",
  icon: ColorWheelIcon,
  components: { input: ThemeInput },
  fieldsets: [
    {
      name: "lightColors",
      title: "Custom colours",
      description:
        "Optional. Replace any of the theme's colours, e.g. to match your logo. Dark mode has its own colours.",
      options: { collapsible: true, collapsed: true },
      hidden: ({ parent }) => !isModeUsed(resolveTheme(parent), "light"),
    },
    {
      name: "typography",
      title: "Custom fonts and text styles",
      description:
        "Optional. Change the fonts for the whole website, then adjust particular kinds of text.",
      options: { collapsible: true, collapsed: true },
    },
  ],
  validation: (rule) =>
    rule
      .custom((value) => {
        const warnings = themeContrastWarnings(resolveTheme(value));
        return warnings.length > 0 ? warnings.join(" ") : true;
      })
      .warning(),
  fields: [
    defineField({
      name: "preset",
      title: "Theme",
      description:
        "A ready-made combination of colours and fonts for the whole website.",
      type: "string",
      options: {
        list: themePresets.map(({ title, value }) => ({ title, value })),
      },
      components: { input: ThemePresetInput },
      initialValue: defaultTheme.preset,
    }),
    defineField({
      name: "colorMode",
      title: "Light or dark",
      description:
        "Matching the visitor's device shows dark colours to people who've set their phone or computer to dark mode.",
      type: "string",
      options: { list: [...colorModes], layout: "radio" },
      initialValue: defaultTheme.colorMode,
    }),
    defineField({
      name: "hasModeToggle",
      title: "Let visitors switch between light and dark",
      description:
        "Adds a button to the menu, or to the corner of the page if the menu is hidden. Visitors see the option chosen above until they press it, and their choice is remembered.",
      type: "boolean",
      initialValue: defaultTheme.hasModeToggle,
    }),
    ...colourFields("lightColors"),
    defineField({
      name: "darkColors",
      title: "Custom colours in dark mode",
      description: "Optional. Replace any of the theme's dark mode colours.",
      type: "object",
      options: { collapsible: true, collapsed: true },
      hidden: ({ parent }) => !isModeUsed(resolveTheme(parent), "dark"),
      fields: colourFields(),
    }),
    fontField("headingFont", "Heading font"),
    fontField("bodyFont", "Text font"),
    defineField({
      name: "textStyles",
      title: "Text styles",
      description: "Anything left blank keeps the theme's usual look.",
      type: "object",
      fieldset: "typography",
      options: { collapsible: false },
      fields: textRoles.map(({ value, title, description }) =>
        defineField({
          name: value,
          title,
          description,
          type: "object",
          options: { collapsible: true, collapsed: true, columns: 2 },
          fields: textStyleFields(value),
        }),
      ),
    }),
  ],
});
