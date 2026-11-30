import { loadEnvConfig } from "@next/env";
import {
  defineBlueprint,
  defineSyncTagInvalidateFunction,
} from "@sanity/blueprints";

const dev = process.env.NODE_ENV !== "production";
loadEnvConfig(process.cwd(), dev, { info: () => null, error: console.error });

const {
  NEXT_PUBLIC_SANITY_PROJECT_ID: projectId,
  NEXT_PUBLIC_SANITY_DATASET: dataset,
  REVALIDATE_URL: revalidateUrl,
  SANITY_REVALIDATE_SECRET: revalidateSecret,
} = process.env;

// Blueprint `env` is additive, so leaving a value out keeps what's already deployed
const env = Object.fromEntries(
  [
    ["REVALIDATE_URL", revalidateUrl],
    ["SANITY_REVALIDATE_SECRET", revalidateSecret],
  ].filter((entry): entry is [string, string] => Boolean(entry[1])),
);

/**
 * Deployed with `pnpm sanity blueprints deploy`, see "Targeted revalidation" in
 * SANITY.md. A dataset can only have one sync tag invalidate function, so it's
 * scoped to the dataset this site reads.
 */
export default defineBlueprint({
  resources: [
    defineSyncTagInvalidateFunction({
      name: "invalidate-sync-tags",
      event:
        projectId && dataset
          ? { resource: { type: "dataset", id: `${projectId}.${dataset}` } }
          : undefined,
      env: Object.keys(env).length > 0 ? env : undefined,
    }),
  ],
});
