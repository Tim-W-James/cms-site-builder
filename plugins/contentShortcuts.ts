import { siteConfig } from "@/site.config";

export type ContentShortcut = {
  /** The schema type, which is also its item's id in `structure.ts`. */
  typeName: string;
  title: string;
  action: string;
};

const { blog, projects } = siteConfig.modules;

/** The content editors are offered first, in the order of the content list. */
export const contentShortcuts: ContentShortcut[] = [
  { typeName: "home", title: "Home Page", action: "Edit home page" },
  { typeName: "page", title: "Pages", action: "View and add pages" },
  ...(blog.enabled
    ? [{ typeName: "post", title: blog.title, action: "View and add posts" }]
    : []),
  ...(projects.enabled
    ? [
        {
          typeName: "project",
          title: projects.title,
          action: "View and add projects",
        },
        {
          typeName: "projectOrder",
          title: `${projects.title} order`,
          action: "Choose what comes first",
        },
      ]
    : []),
  { typeName: "sharedFile", title: "Files", action: "View and add files" },
  { typeName: "navigation", title: "Menu", action: "Edit menu" },
  {
    typeName: "announcement",
    title: "Announcement",
    action: "Edit announcement",
  },
  { typeName: "branding", title: "Branding", action: "Edit branding" },
  { typeName: "settings", title: "Settings", action: "Edit settings" },
];
