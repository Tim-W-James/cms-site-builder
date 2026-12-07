import "./(site)/globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

/**
 * Served for URLs that match no route. The site and Studio have separate root
 * layouts, so this page renders its own document without the site chrome.
 */
const GlobalNotFound = () => (
  <html lang="en">
    <body>
      <main className="site-container py-16">
        <h1 className="font-bold text-3xl">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          This page may have been moved or deleted.
        </p>
        {/* A plain anchor: there's no shared layout to navigate within */}
        <a className="mt-6 inline-block text-primary underline" href="/">
          Go back home
        </a>
      </main>
    </body>
  </html>
);
export default GlobalNotFound;
