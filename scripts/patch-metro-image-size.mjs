import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
const require = createRequire(import.meta.url);
const metro = dirname(require.resolve("metro/package.json"));
const file = join(metro, "src", "Assets.js");
const source = readFileSync(file, "utf8");
const original =
  'const isImageInput = assetInfo.files[0].includes(".zip/")\n    ? _fs.default.readFileSync(assetInfo.files[0])\n    : assetInfo.files[0];';
const patched =
  "const isImageInput = isImage ? _fs.default.readFileSync(assetInfo.files[0]) : null; // ORRB: image-size 2.x accepts bytes, not filenames";
if (source.includes(patched)) {
  console.log("Metro image-size adapter already applied");
} else if (source.includes(original)) {
  writeFileSync(file, source.replace(original, patched));
  console.log("Applied Metro byte-input adapter for patched image-size");
} else {
  throw new Error(
    "Metro Assets.js signature changed; review image-size adapter before building.",
  );
}
