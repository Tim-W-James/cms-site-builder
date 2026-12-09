import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

const config: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Sanity Live revalidates cache tags as content changes, so cached entries
  // can otherwise live indefinitely.
  cacheLife: { default: sanity },
  // Memoises client components automatically. `experimental.turbopackRustReactCompiler`
  // swaps in the faster native implementation once it's stable.
  reactCompiler: true,
  experimental: {
    // Serves `app/global-not-found.tsx`, needed because the site and Studio
    // have separate root layouts
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Video section thumbnails
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
};

export default config;
