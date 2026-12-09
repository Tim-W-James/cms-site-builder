import type { ReactNode } from "react";

/** The main page of the blog or portfolio: heading, description and a card grid. */
const IndexPage = ({
  title,
  description,
  emptyMessage,
  children,
}: {
  title: string;
  description: string;
  emptyMessage: string;
  children: ReactNode[];
}) => (
  <div className="site-container py-8">
    <header className="mb-8">
      <h1 className="font-bold text-4xl">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>
    </header>
    {children.length > 0 ? (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    ) : (
      <p className="text-muted-foreground">{emptyMessage}</p>
    )}
  </div>
);
export default IndexPage;
