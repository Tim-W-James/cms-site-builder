import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  type FetchOptions,
  getDraftFetchOptions,
  publishedFetchOptions,
} from "@/lib/sanity/live";
import { fetchPage } from "@/lib/sanity/queries";
import Sections from "@/sections/Sections";

type CmsPageProps = {
  /** Omit for the home page. */
  path?: string;
};

const PageContent = async ({
  path,
  ...options
}: CmsPageProps & FetchOptions) => {
  const page = await fetchPage(path, options);
  // The home page renders placeholders until it has been created in the CMS
  if (!page && path !== undefined) {
    notFound();
  }

  return (
    <article className="pb-8">
      <header className="site-container pt-8 pb-2">
        <h1 className="font-bold text-4xl">{page?.title ?? "Heading"}</h1>
      </header>
      <Sections sections={page?.sections} />
    </article>
  );
};

const DraftPageContent = async ({ path }: CmsPageProps) => (
  <PageContent path={path} {...(await getDraftFetchOptions())} />
);

/**
 * Serves published content from the cache, or streams draft content with
 * stega encoding for Visual Editing while Draft Mode is enabled.
 */
const CmsPage = async ({ path }: CmsPageProps) => {
  const { isEnabled: isDraftMode } = await draftMode();
  if (isDraftMode) {
    return (
      <Suspense fallback={<div className="site-container py-8">Loading…</div>}>
        <DraftPageContent path={path} />
      </Suspense>
    );
  }

  return <PageContent path={path} {...publishedFetchOptions} />;
};
export default CmsPage;
