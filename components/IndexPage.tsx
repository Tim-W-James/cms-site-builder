import type { ReactNode } from "react";

/** The main page of the blog or portfolio: heading, description and a card grid. */
const IndexPage = ({
  title,
  description,
  emptyMessage,
  filters,
  pagination,
  isEvenHeight = true,
  isFullWidth = false,
  children,
}: {
  title: string;
  description: string;
  emptyMessage: string;
  filters?: ReactNode;
  pagination?: ReactNode;
  /** Whether cards in a row stretch to match the tallest. */
  isEvenHeight?: boolean;
  /** Whether it reaches the edges of wide screens, with room for more columns. */
  isFullWidth?: boolean;
  children: ReactNode[];
}) => (
  <div
    className={`site-container py-8 ${isFullWidth ? "[--page-width:none]" : ""}`}
  >
    <header className="mb-8">
      <h1 className="type-title">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>
      {filters ? <div className="mt-6 empty:hidden">{filters}</div> : null}
    </header>
    {children.length > 0 ? (
      <div
        className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${isFullWidth ? "2xl:grid-cols-4" : ""} ${isEvenHeight ? "" : "items-start"}`}
      >
        {children}
      </div>
    ) : (
      <p className="text-muted-foreground">{emptyMessage}</p>
    )}
    {pagination}
  </div>
);
export default IndexPage;
