import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/date";

describe("formatDate", () => {
  it.each([
    ["2026-03-01", "1 March 2026"],
    ["2025-12-31", "31 December 2025"],
    [null, undefined],
  ])("formats %j as %j", (isoDate, expected) => {
    expect(formatDate(isoDate)).toBe(expected);
  });
});
