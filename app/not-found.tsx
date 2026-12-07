import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

const NotFound = () => (
  <>
    <h1>404 - Page Not Found</h1>
    <Link href="/">Go back home</Link>
  </>
);
export default NotFound;
