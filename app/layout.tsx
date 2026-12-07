import "bootstrap/dist/css/bootstrap.min.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getServerEnv } from "@/lib/env/server";

export const metadata: Metadata = {
  metadataBase: new URL(getServerEnv().siteUrl),
  manifest: "/favicon/site.webmanifest",
  icons: { icon: "/favicon/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#000",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <body className="bg-white text-black">{children}</body>
  </html>
);
export default RootLayout;
