/** Treats empty variables (e.g. `SANITY_API_READ_TOKEN=`) as unset. */
export const blankToUndefined = (value: string | undefined) =>
  value === "" ? undefined : value;
