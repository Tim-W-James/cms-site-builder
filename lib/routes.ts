/** Where each routable document type lives on the website. */
const routePrefixes: Record<string, string> = {
  page: "",
  post: "blog/",
  project: "projects/",
};

export const blogIndexHref = "/blog";
export const projectsIndexHref = "/projects";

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
