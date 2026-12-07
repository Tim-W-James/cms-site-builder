import "server-only";

import { z } from "zod";
import { blankToUndefined } from "@/lib/env/blankToUndefined";

const serverEnvSchema = z.object({
  readToken: z.string().optional(),
  revalidateSecret: z.string().optional(),
  siteUrl: z.url(),
  liveWaitForFunction: z.stringbool().default(false),
  vercelEnv: z.enum(["production", "preview", "development"]).optional(),
});

/**
 * The production origin, also on preview deployments, so canonical URLs and
 * the sitemap never point search engines at a preview.
 */
const resolveSiteUrl = () => {
  const explicitUrl = blankToUndefined(process.env.SITE_URL);
  if (explicitUrl) {
    return explicitUrl;
  }
  // Vercel system variable: the production domain, without a protocol
  const vercelProductionHost = blankToUndefined(
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  );
  return vercelProductionHost
    ? `https://${vercelProductionHost}`
    : "http://localhost:3000";
};

const parseServerEnv = () =>
  serverEnvSchema.parse({
    readToken: blankToUndefined(process.env.SANITY_API_READ_TOKEN),
    revalidateSecret: blankToUndefined(process.env.SANITY_REVALIDATE_SECRET),
    siteUrl: resolveSiteUrl(),
    liveWaitForFunction: blankToUndefined(
      process.env.SANITY_LIVE_WAIT_FOR_FUNCTION,
    ),
    vercelEnv: blankToUndefined(process.env.VERCEL_ENV),
  });

/** Server-only configuration and secrets. */
export const getServerEnv = () => {
  const { vercelEnv, ...env } = parseServerEnv();
  return {
    ...env,
    /**
     * Search engines may index this deployment. False on Vercel preview and
     * development deployments, so only production appears in search results.
     */
    allowIndexing: vercelEnv === undefined || vercelEnv === "production",
  };
};
