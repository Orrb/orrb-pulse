import { rmSync, readdirSync } from "node:fs";
for (const root of ["packages", "apps"])
  for (const dir of readdirSync(root))
    for (const name of ["dist", ".expo"])
      rmSync(root + "/" + dir + "/" + name, { recursive: true, force: true });
rmSync("coverage", { recursive: true, force: true });
