import { createClient } from "next-sanity";
import { publicEnv } from "@/lib/env/public";

export const client = createClient({
  projectId: publicEnv.projectId,
  dataset: publicEnv.dataset,
  apiVersion: publicEnv.apiVersion,
  useCdn: true,
  perspective: "published",
  stega: { studioUrl: "/studio" },
});
