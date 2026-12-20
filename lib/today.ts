import { cacheLife } from "next/cache";
import { toIsoDate } from "@/lib/date";

/**
 * Today's date for statically rendered pages, refreshed daily. It can lag
 * behind, so correct it in the browser where that matters.
 */
// biome-ignore lint/suspicious/useAwait: "use cache" only works in async functions
export const fetchToday = async () => {
  "use cache";
  cacheLife("days");
  return toIsoDate(new Date());
};
