import type { ResolvedTheme } from "@/lib/theme/resolveTheme";
import type { TextStyle } from "@/lib/theme/textStyles";

/** A menu item, as far as its width is concerned. */
export type MenuRowItem = {
  kind: "link" | "button" | "group";
  label: string;
  hasIcon: boolean;
};

type MenuRow = {
  items: MenuRowItem[];
  /** What the links share their row with; omitted when they have their own. */
  beside?: {
    siteTitle: string;
    /** Width over height; the logo replaces the title when there is one. */
    logoAspectRatio?: number | null;
    hasModeToggle: boolean;
  };
  textStyles: ResolvedTheme["textStyles"];
};

/*
 * Widths are in rem, matching the classes in `Nav` and `NavEntryList`. Text is
 * an estimate, as the website's fonts aren't loaded in the Studio.
 */
const characterWidth = 0.55;
const uppercaseWidth = 0.7;
const wordmarkSize = 1.25;
const logoHeight = 2.5;
const modeToggleWidth = 2.5;
const iconWidth = 2;
const itemGap = 0.25;
const sectionGap = 1.5;
/** Padding, plus the arrow on dropdowns. */
const itemSpacing: Record<MenuRowItem["kind"], number> = {
  link: 1.5,
  button: 2,
  group: 2.75,
};

/** The space inside `site-container`. */
const containedWidth = 62;
/** The space on a small (1280px) laptop, as wider screens have more room. */
const fullWidth = 78;

const textWidth = (
  text: string,
  { size = 100, letterSpacing = 0, textCase }: TextStyle = {},
) =>
  (text.length *
    (size / 100) *
    ((textCase === "uppercase" ? uppercaseWidth : characterWidth) * 100 +
      letterSpacing)) /
  100;

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0);

const menuRowWidth = ({ items, beside, textStyles }: MenuRow) => {
  const menuStyle = { ...textStyles.body, ...textStyles.menu };
  const buttonStyle = { ...menuStyle, ...textStyles.button };
  const itemWidths = items.map(
    ({ kind, label, hasIcon }) =>
      textWidth(label, kind === "button" ? buttonStyle : menuStyle) +
      itemSpacing[kind] +
      (hasIcon ? iconWidth : 0) +
      itemGap,
  );
  if (!beside) {
    return sum(itemWidths);
  }
  const brandWidth = beside.logoAspectRatio
    ? beside.logoAspectRatio * logoHeight
    : textWidth(beside.siteTitle, textStyles.wordmark) * wordmarkSize;
  return sum([
    ...itemWidths,
    brandWidth + sectionGap,
    beside.hasModeToggle ? modeToggleWidth + sectionGap : 0,
  ]);
};

const listOptions = new Intl.ListFormat("en", { type: "disjunction" });

/** Suggests what to change when a row of menu items is likely to wrap. */
export const menuWidthWarning = ({
  isFullWidth,
  ...row
}: MenuRow & { isFullWidth: boolean }): string | undefined => {
  const width = menuRowWidth(row);
  if (width <= (isFullWidth ? fullWidth : containedWidth)) {
    return;
  }
  const suggestions = [
    "shorten the labels",
    ...(row.items.some(({ hasIcon }) => hasIcon) ? ["remove some icons"] : []),
    "group items in a Dropdown",
    ...(!isFullWidth && width <= fullWidth
      ? ["turn on Use the full width of the screen"]
      : []),
    "choose the Menu button or Side layout",
  ];
  return `The menu may not fit on one line${isFullWidth ? " on smaller laptops" : ""}. To make room, ${listOptions.format(suggestions)}.`;
};
