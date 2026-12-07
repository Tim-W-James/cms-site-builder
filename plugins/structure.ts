import type { StructureResolver } from "sanity/structure";

const listedTypeNames = new Set(["home", "page", "navigation", "settings"]);

/**
 * Pages first, then site-wide documents. Types added later (e.g. for a
 * client) are appended automatically.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().singleton("home"),
      S.documentTypeListItem("page").title("Pages"),
      S.divider(),
      S.listItem().singleton("navigation"),
      S.listItem().singleton("settings"),
      ...S.documentTypeListItems().filter((listItem) => {
        const id = listItem.getId();
        return id !== undefined && !listedTypeNames.has(id);
      }),
    ]);
