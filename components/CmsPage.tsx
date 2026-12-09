import { notFound, permanentRedirect, redirect } from "next/navigation";
import DraftAware from "@/components/DraftAware";
import { resolveLink } from "@/lib/link";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPage, fetchRedirect } from "@/lib/sanity/queries";
import { hasOwnHeading } from "@/sections/hasOwnHeading";
import Sections from "@/sections/Sections";

type CmsPageProps = {
  /** Omit for the home page. */
  path?: string;
};

/** Follows a redirect from an old page address, otherwise shows the 404 page. */
const redirectOrNotFound = async (path: string) => {
  const match = await fetchRedirect(path);
  const target = resolveLink(match?.to);
  if (target) {
    if (match?.isPermanent === false) {
      redirect(target.href);
    }
    permanentRedirect(target.href);
  }
  notFound();
};

const PageContent = async ({
  path,
  ...options
}: CmsPageProps & FetchOptions) => {
  const page = await fetchPage(path, options);
  // The home page renders placeholders until it has been created in the CMS
  if (!page && path !== undefined) {
    await redirectOrNotFound(path);
  }

  return (
    <article className="pb-8">
      {hasOwnHeading(page?.sections) ? null : (
        <header className="site-container pt-8 pb-2">
          <h1 className="font-bold text-4xl">{page?.title ?? "Heading"}</h1>
        </header>
      )}
      <Sections sections={page?.sections} />
    </article>
  );
};

/** The home page, or a page by path. */
const CmsPage = ({ path }: CmsPageProps) => (
  <DraftAware render={(options) => <PageContent path={path} {...options} />} />
);
export default CmsPage;
