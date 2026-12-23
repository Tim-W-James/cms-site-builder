/**
 * Turns the content in `seed/` into an import file and imports it.
 */

import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  isSeedTemplate,
  type SeedTemplate,
  seedTemplates,
} from "../seed/documents.ts";

/** The template by name, after explaining the choices when there's none. */
export const parseTemplate = (name: string): SeedTemplate | undefined => {
  if (isSeedTemplate(name)) {
    return name;
  }
  console.error(
    `Unknown template "${name}". Use one of: ${Object.keys(seedTemplates).join(", ")}.`,
  );
  return undefined;
};

export const toNdjson = (template: SeedTemplate) =>
  seedTemplates[template](new Date())
    .map((document) => `${JSON.stringify(document)}\n`)
    .join("");

/** Runs `sanity datasets import`, which asks for a dataset when none is given. */
export const importNdjson = (
  ndjson: string,
  { dataset, replace }: { dataset: string | undefined; replace: boolean },
) => {
  const directory = mkdtempSync(join(tmpdir(), "sanity-seed-"));
  try {
    const file = join(directory, "data.ndjson");
    writeFileSync(file, ndjson);
    const { status } = spawnSync(
      "sanity",
      [
        "datasets",
        "import",
        file,
        replace ? "--replace" : "--missing",
        ...(dataset ? ["--dataset", dataset] : []),
      ],
      { stdio: "inherit" },
    );
    return status ?? 1;
  } finally {
    rmSync(directory, { recursive: true });
  }
};
