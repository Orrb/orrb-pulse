import { createRequire } from "node:module";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
const require = createRequire(resolve(process.cwd(), "package.json"));
const cli = require.resolve("expo/bin/cli");
const child = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: { ...process.env, EXPO_NO_TELEMETRY: "1" },
});
if (child.error) throw child.error;
process.exit(child.status ?? 1);
