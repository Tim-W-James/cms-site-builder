import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

const NotFound = () => (
  <div className="site-container py-16">
    <h1 className="font-bold text-3xl">Page not found</h1>
    <p className="mt-4 text-muted-foreground">
      This page may have been moved or deleted.
    </p>
    <Link className="mt-6 inline-block text-primary underline" href="/">
      Go back home
    </Link>
  </div>
);
export default NotFound;
