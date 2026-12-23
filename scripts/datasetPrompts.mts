/**
 * Prompts shared by the scripts that change a Sanity dataset's content.
 */

import { spawnSync } from "node:child_process";
import process from "node:process";
import { createInterface } from "node:readline/promises";

/** Datasets a live website reads from, by Sanity's naming convention. */
const productionDatasets: ReadonlySet<string> = new Set(["production"]);

const yes = /^y(?:es)?$/iu;

export const isProductionDataset = (dataset: string) =>
  productionDatasets.has(dataset);

const ask = async (question: string) => {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    return (await readline.question(question)).trim();
  } finally {
    readline.close();
  }
};

/** The given dataset, or one the person picks from the project's datasets. */
export const chooseDataset = async (dataset: string | undefined) => {
  if (dataset) {
    return dataset;
  }
  if (!process.stdin.isTTY) {
    return undefined;
  }
  spawnSync("sanity", ["datasets", "list"], { stdio: "inherit" });
  return (await ask("Dataset: ")) || undefined;
};

/**
 * Shows the warning and asks to go ahead. A production dataset only goes
 * ahead when the person types its name; others accept "y". Without a terminal
 * to answer in, nothing goes ahead.
 */
export const confirmChange = async (dataset: string, warning: string) => {
  if (!process.stdin.isTTY) {
    console.error(
      `${warning}\nRun this in a terminal to confirm. Nothing was changed.`,
    );
    return false;
  }
  console.warn(`\n${warning}`);
  const isConfirmed = isProductionDataset(dataset)
    ? (await ask(
        `"${dataset}" is a production dataset. Type its name to continue: `,
      )) === dataset
    : yes.test(await ask("Continue? (y/N) "));
  if (!isConfirmed) {
    console.error("Cancelled. Nothing was changed.");
  }
  return isConfirmed;
};
