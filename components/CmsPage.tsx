import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { Suspense } from "react";
import PortableTextRenderer from "@/components/portableText/PortableTextRenderer";
import {
  type FetchOptions,
  getDraftFetchOptions,
  publishedFetchOptions,
} from "@/lib/sanity/live";
import { fetchPage } from "@/lib/sanity/queries";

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

  const content = page?.content;
  return (
    <article className="site-container py-8">
      <h1 className="font-bold text-4xl">{content?.header ?? "Heading"}</h1>
      <hr className="my-6" />
      {/* flow-root contains floated images so they don't overlap the footer */}
      <div className="prose prose-theme flow-root max-w-none">
        {content?.body ? (
          <PortableText
            components={PortableTextRenderer}
            value={content.body}
          />
        ) : (
          "Body"
        )}
      </div>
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
