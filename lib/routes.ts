/** Where each routable document type lives on the website. */
const routePrefixes: Record<string, string> = {
  page: "",
  post: "blog/",
  project: "projects/",
};

export const blogIndexHref = "/blog";
export const blogPageHref = (page: number) =>
  page === 1 ? blogIndexHref : `/blog/page/${page}`;
export const blogTagHref = (slug: string) => `/blog/tags/${slug}`;
export const projectsIndexHref = "/projects";
export const projectTagHref = (slug: string) => `/projects/tags/${slug}`;

/** The address of a file managed under Files, which survives replacing it. */
export const fileHref = (name: string) => `/files/${name}`;

/**
 * The website address of a document, e.g. `/blog/hello` for a post, or
 * `undefined` when the type isn't routable or the document has no path.
 */
export const documentHref = (type: string, path: string | null | undefined) => {
  if (type === "home") {
    return "/";
  }
  const prefix = routePrefixes[type];
  return prefix === undefined || !path ? undefined : `/${prefix}${path}`;
};
