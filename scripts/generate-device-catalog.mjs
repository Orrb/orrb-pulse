import fs from "node:fs";
import { devices } from "@playwright/test";
import prettier from "prettier";

const groups = {
  "Apple iPhone models": [],
  "Samsung Galaxy models": [],
  "Google Pixel models": [],
  "Foldable and cover-screen models": [],
  "Named tablets": [],
  "Other mobile models": [],
};
const result = {};
for (const [name, entry] of Object.entries(devices)) {
  // A model's portrait viewport is listed once. Storybook's native rotate/custom
  // controls support further ratios. Desktop-only and landscape duplicates are excluded.
  if (!entry.isMobile || /landscape/i.test(name)) continue;
  const key =
    "model-" +
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "");
  const tablet = /ipad|tab s|playbook|kindle|nexus (7|10)/i.test(name);
  const group = tablet
    ? "Named tablets"
    : /fold|flip/i.test(name)
      ? "Foldable and cover-screen models"
      : /^iphone/i.test(name)
        ? "Apple iPhone models"
        : /^galaxy/i.test(name)
          ? "Samsung Galaxy models"
          : /^pixel/i.test(name)
            ? "Google Pixel models"
            : "Other mobile models";
  const { width, height } = entry.viewport;
  result[key] = {
    name: name + " · " + width + " × " + height,
    styles: { width: width + "px", height: height + "px" },
    type: tablet ? "tablet" : "mobile",
  };
  groups[group].push(key);
}
const source =
  "// Generated from the installed Playwright device descriptors. Logical browser viewports; not physical screen resolution.\n" +
  "export const namedDevices = " +
  JSON.stringify(result, null, 2) +
  " as const;\n" +
  "export const namedDeviceGroups = " +
  JSON.stringify(
    Object.entries(groups)
      .filter(([, keys]) => keys.length)
      .map(([label, keys]) => ({ label, keys })),
    null,
    2,
  ) +
  " as const;\n";
fs.writeFileSync(
  "apps/playground/workbench/device-catalog.ts",
  await prettier.format(source, { parser: "typescript" }),
);
console.log(Object.keys(result).length + " named device viewports");
