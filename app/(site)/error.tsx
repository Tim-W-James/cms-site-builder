"use client";

import Link from "next/link";
import { useEffect } from "react";
import { toErrorDetails } from "@/lib/errorDetails";

const SiteError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const { message, digest, stack } = toErrorDetails(error);

  return (
    <div className="site-container py-16">
      <div role="alert">
        <h1 className="type-heading">Something went wrong</h1>
        <p className="mt-4 text-muted-foreground">
          This page couldn't be loaded. Please try again, or come back later if
          the problem continues.
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          className="type-button inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-primary-foreground transition-opacity hover:opacity-85"
          onClick={retry}
          type="button"
        >
          Try again
        </button>
        <Link className="text-primary underline" href="/">
          Go back home
        </Link>
      </div>
      <details className="mt-10 rounded-md border text-sm">
        <summary className="cursor-pointer px-4 py-3 font-semibold">
          Error details
        </summary>
        <div className="space-y-3 border-t px-4 py-3">
          <p className="break-words font-mono">{message}</p>
          {digest ? (
            <p className="text-muted-foreground">
              Reference: <span className="font-mono">{digest}</span>
            </p>
          ) : null}
          {stack ? (
            <pre className="max-h-80 overflow-auto rounded bg-muted p-3 font-mono text-muted-foreground text-xs">
              {stack}
            </pre>
          ) : null}
        </div>
      </details>
    </div>
  );
};
export default SiteError;
