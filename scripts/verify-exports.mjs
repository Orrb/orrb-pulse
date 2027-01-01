import { readdirSync, readFileSync, existsSync } from "node:fs";
for (const dir of readdirSync("packages")) {
  const path = "packages/" + dir;
  const pkg = JSON.parse(readFileSync(path + "/package.json", "utf8"));
  for (const target of Object.values(pkg.exports["."]))
    if (!existsSync(path + "/" + target))
      throw new Error(pkg.name + ": missing " + target);
  if (!pkg.name.startsWith("@orrb/"))
    throw new Error("Unexpected package scope");
  console.log(pkg.name + " exports present");
}
