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
        { route: "/", type: "index" },
        {
          route: "/:path",
          filter: `_type == "pages" && metadata.path.current == $path`,
        },
      ]),
      locations: {
        index: defineLocations({
          locations: [{ title: "Home", href: "/" }],
        }),
        pages: defineLocations({
          select: { title: "metadata.title", path: "metadata.path.current" },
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
          message: "Navigation is displayed on every page",
          tone: "positive",
        }),
        settings: defineLocations({
          message: "Settings are used for every page's metadata",
          tone: "positive",
        }),
      },
    },
  });
