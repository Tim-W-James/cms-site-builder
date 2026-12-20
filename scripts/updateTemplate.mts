/**
 * Merges the latest template into a project created from it, on a new branch.
 * Usage and conflict handling: "Updating from the template" in SANITY.md.
 */

import { execFileSync, spawnSync } from "node:child_process";
import process from "node:process";
import { parseArgs } from "node:util";

const templateUrl = "https://github.com/Tim-W-James/cms-site-builder.git";
const generatedFiles = ["pnpm-lock.yaml", "sanity.types.ts", "schema.json"];
const breakingCommit = "^[a-z]+(\\([^)]*\\))?!:|^BREAKING[ -]CHANGE:";

/** Runs a git command and returns its output. */
const git = (...args: string[]) =>
  execFileSync("git", args, { encoding: "utf8" }).trim();

/** Runs a command attached to the terminal and returns whether it succeeded. */
const run = (command: string, ...args: string[]) =>
  spawnSync(command, args, { stdio: "inherit" }).status === 0;

/** Whether a git query succeeds, for commands that answer by exit code. */
const gitSucceeds = (...args: string[]) =>
  spawnSync("git", args, { stdio: "ignore" }).status === 0;

const shorten = (commit: string) => git("rev-parse", "--short", commit);

const fail = (message: string): never => {
  console.error(`\n${message}`);
  process.exit(1);
};

const countChangedFiles = (from: string, to: string) => {
  const files = git("diff", "--name-only", "--no-renames", from, to);
  return files === "" ? 0 : files.split("\n").length;
};

/**
 * The template commit this project was copied from. Copies made by Vercel or
 * GitHub start from a single commit without the template's history, so this
 * finds the template commit whose files are closest to that first commit.
 */
const findCopiedCommit = (template: string) => {
  const [firstCommit = "HEAD"] = git("rev-list", "--max-parents=0", "HEAD")
    .split("\n")
    .slice(-1);
  const [closest] = git("rev-list", template)
    .split("\n")
    .map((commit) => ({
      commit,
      changedFiles: countChangedFiles(commit, firstCommit),
    }))
    .sort((a, b) => a.changedFiles - b.changedFiles);
  if (!closest) {
    return fail("The template has no commits.");
  }
  console.info(
    `This project looks like a copy of template commit ${git("log", "-1", "--format=%h (%s, %as)", closest.commit)}; ${closest.changedFiles} files differed. If that's wrong, delete the branch and run \`pnpm template:update --base <commit>\`.`,
  );
  return closest.commit;
};

/** Records a template commit as already merged, without changing any files. */
const linkHistory = (base: string) => {
  const isLinked = run(
    "git",
    "merge",
    "--quiet",
    "--strategy=ours",
    "--allow-unrelated-histories",
    `--message=chore: link template history at ${shorten(base)}`,
    base,
  );
  if (!isLinked) {
    spawnSync("git", ["merge", "--abort"], { stdio: "ignore" });
    fail("Couldn't link this project to the template's history.");
  }
};

const printIncomingChanges = (template: string) => {
  const range = `HEAD..${template}`;
  console.info("\nTemplate changes:");
  console.info(git("log", "--no-merges", "--format=- %h %s", range));

  const breaking = git(
    "log",
    "--extended-regexp",
    `--grep=${breakingCommit}`,
    "--format=%n%h %B",
    range,
  );
  if (breaking) {
    console.info(`\nBreaking changes that need your attention:\n${breaking}`);
  }
};

/** Rebuilds generated files from the merged sources, then commits the merge. */
const finishMerge = () => {
  if (!gitSucceeds("rev-parse", "--verify", "--quiet", "MERGE_HEAD")) {
    fail("There's no template update in progress.");
  }
  const conflicts = git("diff", "--name-only", "--diff-filter=U");
  if (conflicts) {
    fail(`Resolve and \`git add\` these files first:\n${conflicts}`);
  }
  if (!(run("pnpm", "install") && run("pnpm", "sanity:typegen"))) {
    fail(
      "Couldn't rebuild the generated files. Fix the error above, then run `pnpm template:update --continue`.",
    );
  }
  git("add", "--", ...generatedFiles);
  if (!run("git", "commit", "--quiet", "--no-edit")) {
    fail("Couldn't commit the merge. Run `git commit --no-edit` to finish it.");
  }
  console.info(
    `\nMerged on ${git("branch", "--show-current")}. Run \`pnpm type-check && pnpm lint && pnpm test && pnpm build\`, then merge the branch with a merge commit. Don't squash or rebase it, or the next update loses track of this one.`,
  );
};

const startUpdate = (ref: string, baseOption: string | undefined) => {
  if (git("status", "--porcelain")) {
    fail("Commit or stash your changes first.");
  }

  if (!run("git", "fetch", "--quiet", "--no-tags", templateUrl, ref)) {
    fail(`Couldn't fetch ${ref} from ${templateUrl}.`);
  }
  const template = git("rev-parse", "FETCH_HEAD^{commit}");
  if (gitSucceeds("merge-base", "--is-ancestor", template, "HEAD")) {
    console.info("Already up to date with the template.");
    return;
  }

  const isLinked = gitSucceeds("merge-base", "HEAD", template);
  const base =
    baseOption ?? (isLinked ? undefined : findCopiedCommit(template));
  if (base && git("rev-parse", `${base}^{commit}`) === template) {
    console.info("Already up to date with the template.");
    return;
  }

  const branch = `chore/template-${shorten(template)}`;
  if (!run("git", "switch", "--quiet", "--create", branch)) {
    fail(`Delete or finish the earlier update on ${branch} first.`);
  }
  if (base) {
    linkHistory(base);
  }
  printIncomingChanges(template);

  // Defines the `ours` driver that .gitattributes assigns to some files
  const isMerged = run(
    "git",
    "-c",
    "merge.ours.driver=true",
    "merge",
    "--no-ff",
    "--no-commit",
    `--message=chore: update template to ${shorten(template)}`,
    template,
  );
  if (!isMerged) {
    fail(
      "Resolve the conflicts and `git add` the files, then run `pnpm template:update --continue`. To give up, run `git merge --abort`.",
    );
  }
  finishMerge();
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: "string" },
    continue: { type: "boolean", default: false },
  },
});

if (values.continue) {
  finishMerge();
} else {
  startUpdate(positionals[0] ?? "main", values.base);
}
