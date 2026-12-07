/**
 * Environment values that are safe to ship to the browser (the embedded
 * Studio included). They are referenced literally so Next.js can inline them.
 */
import { z } from "zod";
import { blankToUndefined } from "@/lib/env/blankToUndefined";

const publicEnvSchema = z.object({
  projectId: z.string({
    error: "NEXT_PUBLIC_SANITY_PROJECT_ID must be set",
  }),
  dataset: z.string({ error: "NEXT_PUBLIC_SANITY_DATASET must be set" }),
  // Perspectives (`drafts`, `published`) require 2025-02-19 or later
  apiVersion: z.string().default("2025-02-19"),
  studioTitle: z.string().default("Website"),
});

export const publicEnv = publicEnvSchema.parse({
  projectId: blankToUndefined(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID),
  dataset: blankToUndefined(process.env.NEXT_PUBLIC_SANITY_DATASET),
  apiVersion: blankToUndefined(process.env.NEXT_PUBLIC_SANITY_API_VERSION),
  studioTitle: blankToUndefined(process.env.NEXT_PUBLIC_SANITY_PROJECT_TITLE),
});
