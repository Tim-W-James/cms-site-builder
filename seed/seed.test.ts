import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseEmbed } from "@/lib/embed";
import { validatePagePath } from "@/lib/pagePath";
import { readAnchors } from "@/lib/sectionAnchor";
import { parseVideoUrl } from "@/lib/video";
import { buildSeedDocuments, seedTemplates } from "@/seed/documents";

const assetPrefix = /^(?:image|file)@/u;

type Entry = Record<string, unknown>;

const isEntry = (value: unknown): value is Entry =>
  typeof value === "object" && value !== null;

/** Every object nested anywhere in a value, including itself. */
const collect = (value: unknown): Entry[] =>
  isEntry(value) ? [value, ...Object.values(value).flatMap(collect)] : [];

const stringsIn = (entries: Entry[], field: string) =>
  entries.flatMap((entry) => {
    const value = entry[field];
    return typeof value === "string" ? [value] : [];
  });

describe.each(
  Object.entries(seedTemplates),
)("%s seed documents", (_name, buildDocuments) => {
  const documents = buildDocuments(new Date(2026, 0, 31));
  const entries = collect(documents);

  it("have unique ids", () => {
    const ids = documents.map(({ _id }) => _id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only reference each other", () => {
    const ids = new Set(documents.map(({ _id }) => _id));

    expect(stringsIn(entries, "_ref").filter((ref) => !ids.has(ref))).toEqual(
      [],
    );
  });

  it("only use files that exist", () => {
    const missing = stringsIn(entries, "_sanityAsset").filter(
      (asset) => !existsSync(new URL(asset.replace(assetPrefix, ""))),
    );

    expect(missing).toEqual([]);
  });

  it("only link to sections on the linked page", () => {
    const anchorsById = new Map(
      documents.map((document) => [
        document._id,
        "sections" in document ? readAnchors(document.sections) : [],
      ]),
    );
    const broken = entries.filter(
      ({ section, page }) =>
        typeof section === "string" &&
        !(
          isEntry(page) &&
          typeof page._ref === "string" &&
          anchorsById.get(page._ref)?.includes(section)
        ),
    );

    expect(broken).toEqual([]);
  });

  it("use addresses the website can show", () => {
    const paths = stringsIn(entries, "current");
    const videos = entries.filter(({ shape }) => shape !== undefined);
    const embeds = entries.filter(({ _type }) => _type === "embedSection");

    expect(paths.filter((path) => validatePagePath(path) !== true)).toEqual([]);
    expect(videos.filter(({ url }) => !parseVideoUrl(String(url)))).toEqual([]);
    expect(embeds.filter(({ code }) => !parseEmbed(String(code)))).toEqual([]);
  });
});

describe("demo seed documents", () => {
  it("include events before and after the given date", () => {
    const dates = stringsIn(
      collect(buildSeedDocuments(new Date(2026, 0, 31))),
      "startsOn",
    );

    expect(dates).toEqual([
      "2026-02-21",
      "2026-04-01",
      "2025-12-27",
      "2025-10-03",
    ]);
  });
});
