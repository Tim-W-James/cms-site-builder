/**
 * Called by the Sanity Function in `functions/invalidate-sync-tags` with the
 * sync tags of changed content, before Sanity releases the live event to
 * `<SanityLive waitFor="function">` clients. Expires only those cache entries,
 * immediately rather than stale-while-revalidate, since the refresh that
 * follows must render fresh content. See "Targeted revalidation" in SANITY.md.
 */

import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseTags } from "next-sanity/live";
import { z } from "zod";
import { getServerEnv } from "@/lib/env/server";

const bodySchema = z.object({ syncTags: z.array(z.string()).nonempty() });

const isAuthorized = (header: string | null, secret: string) => {
  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(header ?? "");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};

export const POST = async (request: NextRequest) => {
  const { revalidateSecret } = getServerEnv();
  if (!revalidateSecret) {
    return Response.json(
      { message: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 503 },
    );
  }
  if (!isAuthorized(request.headers.get("authorization"), revalidateSecret)) {
    return Response.json(
      { message: "Invalid or missing bearer token" },
      { status: 401 },
    );
  }

  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json(
      { message: "Body must be JSON with a non-empty `syncTags` string array" },
      { status: 400 },
    );
  }

  const { tags } = parseTags(body.data.syncTags.map((tag) => `sanity:${tag}`));
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({ revalidated: true, tags });
};
