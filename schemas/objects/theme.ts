import { ColorWheelIcon } from "@sanity/icons/ColorWheel";
import { defineField, defineType } from "sanity";
import { isHexColour } from "@/lib/theme/contrast";
import { fontOptions } from "@/lib/theme/fontOptions";
import { defaultThemePreset, themePresets } from "@/lib/theme/presets";
import { colorModes, resolveTheme } from "@/lib/theme/resolveTheme";
import { themeContrastWarnings } from "@/lib/theme/themeToCss";
import { isAdvancedMode } from "@/plugins/advancedMode";
import ColorInput from "@/schemas/fields/ColorInput";
import ThemePresetInput from "@/schemas/fields/ThemePresetInput";

const colourField = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: "string",
    fieldset: "custom",
    placeholder: "#1d4ed8",
    components: { input: ColorInput },
    validation: (rule) =>
      rule.custom((value) =>
        !value || isHexColour(value)
          ? true
          : "Use a six-digit colour code starting with #, e.g. #1d4ed8.",
      ),
  });

const customFieldNames: ReadonlySet<string> = new Set([
  "primaryColor",
  "backgroundColor",
  "textColor",
  "headingFont",
  "bodyFont",
]);

/** Whether any custom colour or font has been set. */
const hasCustomisation = (parent: unknown) =>
  typeof parent === "object" &&
  parent !== null &&
  Object.entries(parent).some(
    ([name, value]) => customFieldNames.has(name) && Boolean(value),
  );

const fontField = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: "Leave blank to use the theme's font.",
    type: "string",
    fieldset: "custom",
    options: {
      list: fontOptions.map(({ title, value }) => ({ title, value })),
    },
  });

export default defineType({
  name: "theme",
  title: "Theme",
  type: "object",
  icon: ColorWheelIcon,
  fieldsets: [
    {
      name: "custom",
      title: "Custom colours and fonts",
      description:
        "Optional. Replace parts of the theme, e.g. to match your logo. Custom colours apply in light mode; dark mode keeps the theme's colours so it stays readable.",
      options: { collapsible: true, collapsed: true },
      // Stays visible once used, so editors can see why the theme looks different
      hidden: ({ parent }) => !(isAdvancedMode() || hasCustomisation(parent)),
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
      initialValue: defaultThemePreset.value,
    }),
    defineField({
      name: "colorMode",
      title: "Light or dark",
      description:
        "Matching the visitor's device shows dark colours to people who've set their phone or computer to dark mode.",
      type: "string",
      options: { list: [...colorModes], layout: "radio" },
      initialValue: "light",
    }),
    colourField(
      "primaryColor",
      "Brand colour",
      "Used for buttons, links and highlighted sections.",
    ),
    colourField("backgroundColor", "Background colour", "The page background."),
    colourField("textColor", "Text colour", "The main text colour."),
    fontField("headingFont", "Heading font"),
    fontField("bodyFont", "Text font"),
  ],
});
