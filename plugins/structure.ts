import type { StructureResolver } from "sanity/structure";
import { isAdvancedMode } from "@/plugins/advancedMode";
import { siteConfig } from "@/site.config";

const listedTypeNames = new Set([
  "home",
  "page",
  "navigation",
  "announcement",
  "branding",
  "settings",
  "redirect",
  "sharedFile",
  "post",
  "project",
  "projectOrder",
]);

const { blog, projects } = siteConfig.modules;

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
      ...(blog.enabled
        ? [S.documentTypeListItem("post").title(blog.title)]
        : []),
      ...(projects.enabled
        ? [
            S.documentTypeListItem("project").title(projects.title),
            S.listItem().singleton("projectOrder"),
          ]
        : []),
      S.documentTypeListItem("sharedFile").title("Files"),
      S.divider(),
      S.listItem().singleton("navigation"),
      S.listItem().singleton("announcement"),
      S.listItem().singleton("branding"),
      S.listItem().singleton("settings"),
      ...(isAdvancedMode()
        ? [S.documentTypeListItem("redirect").title("Redirects")]
        : []),
      ...S.documentTypeListItems().filter((listItem) => {
        const id = listItem.getId();
        return id !== undefined && !listedTypeNames.has(id);
      }),
    ]);
