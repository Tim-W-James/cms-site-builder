import { describe, expect, it } from "vitest";
import { findNeighbours } from "@/lib/projects";

const projects = [{ path: "first" }, { path: "middle" }, { path: "last" }];

describe("findNeighbours", () => {
  it.each([
    ["first", undefined, "middle"],
    ["middle", "first", "last"],
    ["last", "middle", undefined],
    ["missing", undefined, undefined],
  ])("finds the projects either side of %s", (path, previous, next) => {
    const neighbours = findNeighbours(projects, path);

    expect([neighbours.previous?.path, neighbours.next?.path]).toStrictEqual([
      previous,
      next,
    ]);
  });
});
