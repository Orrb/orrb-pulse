import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const run = spawnSync(
  process.execPath,
  [resolve(root, "scripts/run-expo.mjs"), ...args],
  {
    cwd: resolve(root, "apps/playground"),
    stdio: "inherit",
    env: {
      ...process.env,
      EXPO_PUBLIC_STORYBOOK_ENABLED: "true",
      EXPO_NO_TELEMETRY: "1",
      STORYBOOK_DISABLE_TELEMETRY: "1",
      STORYBOOK_SERVER: "false",
    },
  },
);
process.exit(run.status ?? 1);
