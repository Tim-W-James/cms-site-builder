import { loadEnvConfig } from "@next/env";
import { defineCliConfig } from "sanity/cli";

const projectRoot = process.cwd();
const dev = process.env.NODE_ENV !== "production";
loadEnvConfig(projectRoot, dev, { info: () => null, error: console.error });

// Read directly rather than through `lib/env`, as `loadEnvConfig` must run
// before the environment is read
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export default defineCliConfig({
  api: { projectId, dataset },
  // Lets the CLI (schema extract, manifest extract) resolve `@/` imports in sanity.config.ts
  vite: { resolve: { alias: { "@": projectRoot } } },
  typegen: {
    path: [
      "./app/**/*.{ts,tsx}",
      "./components/**/*.{ts,tsx}",
      "./lib/**/*.ts",
    ],
  },
});
