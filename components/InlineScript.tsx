"use client";

/**
 * Runs a script while the HTML is parsed, before the first paint. When React
 * renders it in the browser instead, the type makes it inert, as the script
 * wouldn't run anyway. See Next.js's "Preventing flash before hydration".
 */
const InlineScript = ({ script }: { script: string }) => (
  <script
    // biome-ignore lint/security/noDangerouslySetInnerHtml: only used with constant scripts, never content
    dangerouslySetInnerHTML={{ __html: script }}
    suppressHydrationWarning
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
  />
);
export default InlineScript;
