import {
  defineDocuments,
  defineLocations,
  presentationTool,
} from "sanity/presentation";

/** Live preview with click-to-edit overlays, rendered through Draft Mode. */
export const presentation = () =>
  presentationTool({
    previewUrl: {
      previewMode: {
        enable: "/api/draft-mode/enable",
        disable: "/api/draft-mode/disable",
      },
    },
    resolve: {
      mainDocuments: defineDocuments([
        { route: "/", type: "home" },
        {
          route: "/:path",
          filter: `_type == "page" && path.current == $path`,
        },
      ]),
      locations: {
        home: defineLocations({
          locations: [{ title: "Home", href: "/" }],
        }),
        page: defineLocations({
          select: { title: "title", path: "path.current" },
          resolve: (doc) =>
            doc?.path
              ? {
                  locations: [
                    { title: doc.title ?? "Untitled", href: `/${doc.path}` },
                  ],
                }
              : null,
        }),
        navigation: defineLocations({
          message: "The menu is displayed on every page",
          tone: "positive",
        }),
        settings: defineLocations({
          message: "Settings are used on every page",
          tone: "positive",
        }),
      },
    },
  });
