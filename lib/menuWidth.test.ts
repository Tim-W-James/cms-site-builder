import { describe, expect, it } from "vitest";
import { type MenuRowItem, menuWidthWarning } from "@/lib/menuWidth";

const item = (
  label: string,
  options: Partial<MenuRowItem> = {},
): MenuRowItem => ({ kind: "link", label, hasIcon: false, ...options });

const sixItems = [
  item("Home"),
  item("Portfolio"),
  item("Prints"),
  item("Studio", { kind: "group" }),
  item("Commissions"),
  item("Contact", { kind: "button" }),
];
const sixItemsWithIcons = sixItems.map((entry) => ({
  ...entry,
  hasIcon: true,
}));
const tenItems = Array.from({ length: 10 }, () => item("Commissions"));
const beside = { siteTitle: "Wren Alcott Illustration", hasModeToggle: true };
const row = { beside, isFullWidth: false, textStyles: {} };

describe("menuWidthWarning", () => {
  it.each([
    { name: "a short menu", menu: { ...row, items: sixItems } },
    {
      name: "a menu that has the full width",
      menu: { ...row, items: sixItemsWithIcons, isFullWidth: true },
    },
    {
      name: "a menu with a row to itself",
      menu: { ...row, items: sixItemsWithIcons, beside: undefined },
    },
    {
      name: "a menu beside a small logo",
      menu: {
        ...row,
        items: sixItemsWithIcons,
        beside: { ...beside, logoAspectRatio: 1 },
      },
    },
  ])("accepts $name", ({ menu }) => {
    expect(menuWidthWarning(menu)).toBeUndefined();
  });

  it.each([
    { name: "icons", menu: { ...row, items: sixItemsWithIcons } },
    {
      name: "larger text",
      menu: { ...row, items: sixItems, textStyles: { menu: { size: 150 } } },
    },
    {
      name: "a wide logo",
      menu: {
        ...row,
        items: sixItems,
        beside: { ...beside, logoAspectRatio: 12 },
      },
    },
  ])("counts $name", ({ menu }) => {
    expect(menuWidthWarning(menu)).toContain("may not fit on one line");
  });

  it("suggests the full width only when it would help", () => {
    const suggestion = "full width of the screen";

    expect(menuWidthWarning({ ...row, items: sixItemsWithIcons })).toContain(
      suggestion,
    );
    expect(menuWidthWarning({ ...row, items: tenItems })).not.toContain(
      suggestion,
    );
    expect(
      menuWidthWarning({ ...row, items: tenItems, isFullWidth: true }),
    ).not.toContain(suggestion);
  });
});
