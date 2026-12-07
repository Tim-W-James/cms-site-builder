import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { Suspense } from "react";
import { Container } from "react-bootstrap";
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
    // Contains floated images so they don't overlap the footer
    <Container className="clearfix">
      <h1 className="pt-3">{content?.header ?? "Heading"}</h1>
      <hr />
      {content?.body ? (
        <PortableText components={PortableTextRenderer} value={content.body} />
      ) : (
        "Body"
      )}
    </Container>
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
      <Suspense fallback={<Container className="pt-3">Loading…</Container>}>
        <DraftPageContent path={path} />
      </Suspense>
    );
  }

  return <PageContent path={path} {...publishedFetchOptions} />;
};
export default CmsPage;
