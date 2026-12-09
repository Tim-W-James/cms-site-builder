import { stegaClean } from "next-sanity";

const columnClassNames: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Responsive grid columns for a section's "columns on wide screens" choice. */
export const gridColumnsClassName = (columns: number | null | undefined) =>
  columnClassNames[stegaClean(columns) ?? 3] ?? columnClassNames[3];
