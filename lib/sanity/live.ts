import { cookies, draftMode } from "next/headers";
import type { QueryParams } from "next-sanity";
import {
  defineLive,
  type LivePerspective,
  resolvePerspectiveFromCookies,
  resolveVariantFromCookies,
} from "next-sanity/live";
import { getServerEnv } from "@/lib/env/server";
import { client } from "@/lib/sanity/client";

const { readToken, liveWaitForFunction } = getServerEnv();

type FetchArgs<QueryString extends string> = {
  query: QueryString;
  params?: QueryParams;
};

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken,
  // Only sent to the browser while Draft Mode is enabled
  browserToken: readToken,
  strict: true,
});

export type FetchOptions = {
  perspective: LivePerspective;
  stega: boolean;
  variant?: string;
};

export const publishedFetchOptions = {
  perspective: "published",
  stega: false,
} as const satisfies FetchOptions;

/**
 * Cached fetch for rendered content. Results are stega-branded, since stega
 * is enabled in Draft Mode for Visual Editing. `sanityFetch` tags the cache
 * entry with the query's sync tags, which Sanity Live and `/api/revalidate`
 * expire as content changes.
 */
export const sanityFetchContent = async <const QueryString extends string>({
  query,
  params = {},
  ...options
}: FetchArgs<QueryString> & FetchOptions) => {
  "use cache";
  const { data } = await sanityFetch({ query, params, ...options });
  return data;
};

/**
 * Cached fetch without stega, for values used as URLs, route params or
 * metadata, where invisible stega characters would corrupt the output.
 */
export const sanityFetchClean = async <const QueryString extends string>({
  query,
  params = {},
  perspective = "published",
}: FetchArgs<QueryString> & { perspective?: LivePerspective }) => {
  "use cache";
  const { data } = await sanityFetch({
    query,
    params,
    perspective,
    stega: false,
  });
  return data;
};

/**
 * Resolves draft-aware fetch options. Reads cookies, so call it only inside a
 * `<Suspense>` boundary and outside `'use cache'`.
 */
export const getDraftFetchOptions = async (): Promise<FetchOptions> => {
  const { isEnabled: isDraftMode } = await draftMode();
  if (!isDraftMode) {
    return publishedFetchOptions;
  }

  const jar = await cookies();
  const perspective = await resolvePerspectiveFromCookies({ cookies: jar });
  const variant = await resolveVariantFromCookies({ cookies: jar });
  return { perspective: perspective ?? "drafts", variant, stega: true };
};

/**
 * Delays live events until the sync tag invalidate Sanity Function has
 * revalidated the cache. Enable only once the Function is deployed.
 */
export const liveWaitFor = liveWaitForFunction ? "function" : undefined;
