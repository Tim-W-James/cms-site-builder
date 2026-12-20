import { describe, expect, it } from "vitest";
import { formatDate, formatDateRange, toIsoDate } from "@/lib/date";

describe("formatDate", () => {
  it.each([
    ["2026-03-01", "1 March 2026"],
    ["2025-12-31", "31 December 2025"],
    [null, undefined],
  ])("formats %j as %j", (isoDate, expected) => {
    expect(formatDate(isoDate)).toBe(expected);
  });
});

describe("formatDateRange", () => {
  it.each([
    ["2026-03-01", null, "1 March 2026"],
    ["2026-03-01", "2026-03-01", "1 March 2026"],
    ["2026-03-01", "2026-03-03", "1 – 3 March 2026"],
    ["2026-03-30", "2026-04-02", "30 March – 2 April 2026"],
    ["2026-12-30", "2027-01-02", "30 December 2026 – 2 January 2027"],
  ])("formats %j to %j as %j", (startsOn, endsOn, expected) => {
    // Intl puts thin spaces around the dash
    expect(formatDateRange(startsOn, endsOn).replace(/\s/gu, " ")).toBe(
      expected,
    );
  });
});

describe("toIsoDate", () => {
  it("uses the local date", () => {
    expect(toIsoDate(new Date(2026, 2, 1, 23, 59))).toBe("2026-03-01");
  });
});
