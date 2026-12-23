/**
 * Imports example content from `seed/` into a Sanity dataset.
 * Usage: "Adding example content" in SANITY.md.
 */

import { writeFileSync } from "node:fs";
import process from "node:process";
import { parseArgs } from "node:util";
import {
  chooseDataset,
  confirmChange,
  isProductionDataset,
} from "./datasetPrompts.mts";
import { importNdjson, parseTemplate, toNdjson } from "./seedImport.mts";

const { values } = parseArgs({
  options: {
    dataset: { type: "string" },
    out: { type: "string" },
    replace: { type: "boolean", default: false },
    template: { type: "string", default: "demo" },
  },
});

/**
 * The dataset to import into, once any overwrite of production is confirmed.
 * Only `--replace` needs it known up front; otherwise the import asks.
 */
const resolveDataset = async (): Promise<
  { ok: true; dataset: string | undefined } | { ok: false }
> => {
  if (!values.replace) {
    return { ok: true, dataset: values.dataset };
  }
  const dataset = await chooseDataset(values.dataset);
  if (!dataset) {
    console.error("Pass --dataset <name> to say which dataset to replace.");
    return { ok: false };
  }
  const isConfirmed =
    !isProductionDataset(dataset) ||
    (await confirmChange(
      dataset,
      `This overwrites documents in "${dataset}" that share an id with the ${values.template} content, including Settings, the Menu and the Home Page.`,
    ));
  return isConfirmed ? { ok: true, dataset } : { ok: false };
};

const run = async () => {
  const template = parseTemplate(values.template);
  if (!template) {
    return 1;
  }
  const ndjson = toNdjson(template);
  if (values.out) {
    writeFileSync(values.out, ndjson);
    return 0;
  }
  const target = await resolveDataset();
  return target.ok
    ? importNdjson(ndjson, { dataset: target.dataset, replace: values.replace })
    : 1;
};

process.exitCode = await run();
