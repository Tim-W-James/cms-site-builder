import {
  defineDocuments,
  defineLocations,
  presentationTool,
} from "sanity/presentation";

/** Live preview with click-to-edit overlays, rendered through Draft Mode. */
export const presentation = () =>
  presentationTool({
    title: "Edit website",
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
        {
          route: "/blog/:slug",
          filter: `_type == "post" && path.current == $slug`,
        },
        { route: "/projects", type: "projectOrder" },
        {
          route: "/projects/:slug",
          filter: `_type == "project" && path.current == $slug`,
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
        post: defineLocations({
          select: { title: "title", path: "path.current" },
          resolve: (doc) =>
            doc?.path
              ? {
                  locations: [
                    {
                      title: doc.title ?? "Untitled",
                      href: `/blog/${doc.path}`,
                    },
                    { title: "Blog", href: "/blog" },
                  ],
                }
              : null,
        }),
        project: defineLocations({
          select: { title: "title", path: "path.current" },
          resolve: (doc) =>
            doc?.path
              ? {
                  locations: [
                    {
                      title: doc.title ?? "Untitled",
                      href: `/projects/${doc.path}`,
                    },
                    { title: "Portfolio", href: "/projects" },
                  ],
                }
              : null,
        }),
        projectOrder: defineLocations({
          locations: [{ title: "Portfolio", href: "/projects" }],
        }),
        navigation: defineLocations({
          message: "The menu is displayed on every page",
          tone: "positive",
        }),
        announcement: defineLocations({
          message: "The announcement is displayed on every page",
          tone: "positive",
        }),
        branding: defineLocations({
          message: "Branding is used on every page",
          tone: "positive",
        }),
        settings: defineLocations({
          message: "Settings are used on every page",
          tone: "positive",
        }),
      },
    },
  });
