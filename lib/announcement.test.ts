import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { announcementScript, isWithinSchedule } from "@/lib/announcement";

const now = Date.parse("2030-06-15T12:00:00Z");
const before = "2030-06-15T11:59:59Z";
const after = "2030-06-15T12:00:01Z";
const exactly = "2030-06-15T12:00:00Z";

/** Runs the pre-paint script against a stand-in for the announcement element. */
const isHiddenByScript = (
  dataset: Record<string, string>,
  getItem: () => string | null = () => null,
) => {
  const element = { dataset, hidden: false };
  // biome-ignore lint/nursery/noImpliedEval: runs our own constant script, which only exists as a string
  const runScript = new Function(
    "document",
    "localStorage",
    announcementScript,
  );
  runScript({ getElementById: () => element }, { getItem });
  return element.hidden;
};

beforeEach(() => {
  vi.useFakeTimers({ now });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("announcement schedule", () => {
  it.each([
    { name: "no dates", startsAt: null, endsAt: null, expected: true },
    { name: "started", startsAt: before, endsAt: null, expected: true },
    { name: "starts now", startsAt: exactly, endsAt: null, expected: true },
    { name: "not started", startsAt: after, endsAt: null, expected: false },
    { name: "not ended", startsAt: null, endsAt: after, expected: true },
    { name: "ends now", startsAt: null, endsAt: exactly, expected: false },
    { name: "ended", startsAt: null, endsAt: before, expected: false },
    { name: "in progress", startsAt: before, endsAt: after, expected: true },
  ])("agrees before and after hydration: $name", ({
    startsAt,
    endsAt,
    expected,
  }) => {
    const isShown = isWithinSchedule({ startsAt, endsAt }, now);
    const isHidden = isHiddenByScript({
      ...(startsAt ? { startsAt } : {}),
      ...(endsAt ? { endsAt } : {}),
    });

    expect(isShown).toBe(expected);
    expect(isHidden).toBe(!expected);
  });
});

describe("announcementScript", () => {
  it.each([
    { name: "closed earlier", dismissed: "v1", expected: true },
    { name: "changed since it was closed", dismissed: "v0", expected: false },
    { name: "never closed", dismissed: null, expected: false },
  ])("handles an announcement $name", ({ dismissed, expected }) => {
    const isHidden = isHiddenByScript({ dismissalId: "v1" }, () => dismissed);

    expect(isHidden).toBe(expected);
  });

  it("shows the announcement when storage is blocked", () => {
    const isHidden = isHiddenByScript({ dismissalId: "v1" }, () => {
      throw new Error("blocked");
    });

    expect(isHidden).toBe(false);
  });
});
