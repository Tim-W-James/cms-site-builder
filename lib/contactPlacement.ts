/** Where a contact detail or social profile appears, besides Contact sections. */
export const contactPlacements = [
  { title: "Footer", value: "footer" },
  { title: "Above the menu", value: "top" },
  { title: "Both", value: "both" },
  { title: "Neither", value: "none" },
] as const;

type ContactPlacement = (typeof contactPlacements)[number]["value"];

/** Used until an editor chooses. */
export const defaultContactPlacement = "footer" satisfies ContactPlacement;

/** Whether a detail with a placement belongs in a place. */
export const isPlacedIn = (
  placement: string | null | undefined,
  place: "footer" | "top",
) => {
  const value = placement ?? defaultContactPlacement;
  return value === "both" || value === place;
};
