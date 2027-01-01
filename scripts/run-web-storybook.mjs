import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const mode = process.argv[2] === "build" ? "build" : "dev";
const args =
  mode === "build"
    ? ["build", "-c", ".storybook", "-o", "storybook-web-dist"]
    : ["dev", "-p", "6006", "-c", ".storybook", "--no-open"];
const run = spawnSync(
  process.execPath,
  [resolve(root, "node_modules/storybook/dist/bin/dispatcher.js"), ...args],
  {
    cwd: resolve(root, "apps/playground"),
    stdio: "inherit",
    env: {
      ...process.env,
      STORYBOOK_DISABLE_TELEMETRY: "1",
      EXPO_NO_TELEMETRY: "1",
    },
  },
);
process.exit(run.status ?? 1);
