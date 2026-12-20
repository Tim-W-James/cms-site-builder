import { describe, expect, it } from "vitest";
import { splitEvents } from "@/lib/events";

const events = [
  { id: "next month", startsOn: "2026-04-10" },
  { id: "long ago", startsOn: "2025-01-01", endsOn: "2025-02-01" },
  { id: "under way", startsOn: "2026-02-01", endsOn: "2026-03-15" },
  { id: "today", startsOn: "2026-03-15", endsOn: null },
  { id: "yesterday", startsOn: "2026-03-14" },
];

describe("splitEvents", () => {
  it("lists upcoming events soonest first and past ones latest first", () => {
    const { upcoming, past } = splitEvents(events, "2026-03-15");

    expect(upcoming.map(({ id }) => id)).toStrictEqual([
      "under way",
      "today",
      "next month",
    ]);
    expect(past.map(({ id }) => id)).toStrictEqual(["yesterday", "long ago"]);
  });

  it("ignores an end date before the start", () => {
    const { upcoming } = splitEvents(
      [{ startsOn: "2026-03-20", endsOn: "2026-03-01" }],
      "2026-03-15",
    );

    expect(upcoming).toHaveLength(1);
  });
});
