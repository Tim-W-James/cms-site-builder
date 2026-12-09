import { draftMode } from "next/headers";
import { type ReactNode, Suspense } from "react";
import {
  type FetchOptions,
  getDraftFetchOptions,
  publishedFetchOptions,
} from "@/lib/sanity/live";

type Render = (options: FetchOptions) => ReactNode;

const DraftContent = async ({ render }: { render: Render }) =>
  render(await getDraftFetchOptions());

/**
 * Renders published content from the cache, or streams draft content with
 * stega encoding for Visual Editing while Draft Mode is enabled.
 */
const DraftAware = async ({ render }: { render: Render }) => {
  const { isEnabled: isDraftMode } = await draftMode();
  if (isDraftMode) {
    return (
      <Suspense fallback={<div className="site-container py-8">Loading…</div>}>
        <DraftContent render={render} />
      </Suspense>
    );
  }

  return render(publishedFetchOptions);
};
export default DraftAware;
