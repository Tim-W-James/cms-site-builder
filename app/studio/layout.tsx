import "./studio.css";

import type { ReactNode } from "react";

/** Root layout for the Studio, kept separate so it loads none of the site's styles. */
const StudioLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);
export default StudioLayout;
