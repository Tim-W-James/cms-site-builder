import type { MetadataRoute } from "next";
import { getServerEnv } from "@/lib/env/server";

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
  sitemap: new URL("/sitemap.xml", getServerEnv().siteUrl).href,
});
export default robots;
