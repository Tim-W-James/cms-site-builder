import type { MetadataRoute } from "next";
import { getServerEnv } from "@/lib/env/server";

const robots = (): MetadataRoute.Robots => {
  const { allowIndexing, siteUrl } = getServerEnv();
  if (!allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
};
export default robots;
