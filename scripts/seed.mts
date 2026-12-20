/**
 * Imports the example website in `seed/` into a Sanity dataset.
 * Usage: "Adding example content" in SANITY.md.
 */

import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import process from "node:process";
import { parseArgs } from "node:util";
import { buildSeedDocuments } from "../seed/documents.ts";

const { values } = parseArgs({
  options: {
    dataset: { type: "string" },
    out: { type: "string" },
    replace: { type: "boolean", default: false },
  },
});

const ndjson = buildSeedDocuments(new Date())
  .map((document) => `${JSON.stringify(document)}\n`)
  .join("");

/** Runs the import, which asks for a dataset when none is given. */
const importDocuments = () => {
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
        values.replace ? "--replace" : "--missing",
        ...(values.dataset ? ["--dataset", values.dataset] : []),
      ],
      { stdio: "inherit" },
    );
    return status ?? 1;
  } finally {
    rmSync(directory, { recursive: true });
  }
};

if (values.out) {
  writeFileSync(values.out, ndjson);
} else {
  process.exitCode = importDocuments();
}
