/**
 * Developer-controlled options for this client's site. Switching a module off
 * hides it from the Studio and the website; its schema stays registered so
 * generated types are the same either way.
 */
export const siteConfig = {
  modules: {
    blog: {
      enabled: true,
      title: "Blog",
      description: "News, articles and updates.",
    },
    projects: {
      enabled: true,
      title: "Portfolio",
      description: "A selection of recent work.",
    },
  },
} as const satisfies {
  modules: Record<
    "blog" | "projects",
    { enabled: boolean; title: string; description: string }
  >;
};
