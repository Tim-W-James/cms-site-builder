import { notFound, permanentRedirect, redirect } from "next/navigation";
import { stegaClean } from "next-sanity";
import DraftAware from "@/components/DraftAware";
import EditableHeading from "@/components/EditableHeading";
import { resolveLink } from "@/lib/link";
import type { FetchOptions } from "@/lib/sanity/live";
import { fetchPage, fetchRedirect, type PageData } from "@/lib/sanity/queries";
import { containerClassName } from "@/sections/containerClassName";
import { firstSectionType } from "@/sections/firstSectionType";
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

/** The page's title, in line with its first section unless centred. */
const PageHeading = ({ page }: { page: PageData | null }) => {
  const layout = stegaClean(page?.headingLayout);
  const firstSection = page?.sections?.[0];
  const heading = (
    <EditableHeading
      as="h1"
      className={layout === "hidden" ? "sr-only" : "type-title"}
      text={page?.title ?? "Heading"}
    />
  );
  return layout === "hidden" ? (
    heading
  ) : (
    <header
      className={`${containerClassName(stegaClean(firstSection?.style)?.width)} pt-8 pb-2 ${layout === "centered" ? "text-center" : ""}`}
    >
      {heading}
    </header>
  );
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
    <article
      className={`pb-8 ${page?.isFullWidth ? "[--page-width:none]" : ""}`}
    >
      {firstSectionType(page?.sections) === "heroSection" ? null : (
        <PageHeading page={page} />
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
