/**
 * Deletes every document in a Sanity dataset, drafts and uploaded images and
 * files included, then imports content from `seed/` in their place.
 * Usage: "Adding example content" in SANITY.md.
 */

import { spawnSync } from "node:child_process";
import process from "node:process";
import { parseArgs } from "node:util";
import { z } from "zod";
import { chooseDataset, confirmChange } from "./datasetPrompts.mts";
import { importNdjson, parseTemplate, toNdjson } from "./seedImport.mts";

const { values } = parseArgs({
  options: {
    dataset: { type: "string" },
    template: { type: "string", default: "starter" },
  },
});

/** Everything but Sanity's own documents, such as permissions and releases. */
const contentIdsQuery = '*[!(_id in path("_.**"))]._id';

/**
 * The ids of every document, drafts and release versions included: API
 * versions before 2025-02-19 query the raw perspective.
 */
const listContentIds = (dataset: string) => {
  const { status, stdout } = spawnSync(
    "sanity",
    [
      "documents",
      "query",
      contentIdsQuery,
      `--dataset=${dataset}`,
      "--api-version=v2021-06-07",
    ],
    { encoding: "utf8", stdio: ["inherit", "pipe", "inherit"] },
  );
  if (status !== 0) {
    return undefined;
  }
  try {
    const result = z.array(z.string()).safeParse(JSON.parse(stdout));
    return result.success ? result.data : undefined;
  } catch {
    return undefined;
  }
};

/** Deletes in one transaction, so references between the documents don't block it. */
const deleteDocuments = (dataset: string, ids: string[]) =>
  spawnSync("sanity", ["documents", "delete", `--dataset=${dataset}`, ...ids], {
    stdio: "inherit",
  }).status ?? 1;

/**
 * Empties the dataset once confirmed. The Studio shows a document that once
 * existed and has no current version as deleted and read-only, so the reset
 * always seeds afterwards to bring the singletons back.
 */
const emptyDataset = async (dataset: string, template: string) => {
  const ids = listContentIds(dataset);
  if (!ids) {
    console.error(`Couldn't list the documents in "${dataset}".`);
    return false;
  }
  if (ids.length === 0) {
    return true;
  }
  const isConfirmed = await confirmChange(
    dataset,
    `This permanently deletes all ${ids.length} documents in "${dataset}", including drafts and uploaded images and files, then imports the ${template} content.`,
  );
  return isConfirmed && deleteDocuments(dataset, ids) === 0;
};

const run = async () => {
  const template = parseTemplate(values.template);
  if (!template) {
    return 1;
  }
  const dataset = await chooseDataset(values.dataset);
  if (!dataset) {
    console.error("Pass --dataset <name> to say which dataset to reset.");
    return 1;
  }
  if (!(await emptyDataset(dataset, template))) {
    return 1;
  }
  const status = importNdjson(toNdjson(template), { dataset, replace: false });
  if (status !== 0) {
    console.error(
      `The dataset is empty but the import failed. Try it again with: pnpm seed --template ${template} --dataset ${dataset}`,
    );
  }
  return status;
};

process.exitCode = await run();
