import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { getServerEnv } from "@/lib/env/server";
import { client } from "@/lib/sanity/client";

/** Entered from the Studio's Presentation tool, which validates a preview secret. */
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: getServerEnv().readToken }),
});
