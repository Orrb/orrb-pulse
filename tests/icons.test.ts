import { describe, expect, it } from "vitest";
import { build } from "esbuild";
import {
  getIconCatalog,
  iconCategories,
  iconUsage,
  searchIcons,
} from "../packages/icons/src/icon-catalog";

const catalog = getIconCatalog();
const names = (query: string) => searchIcons(catalog, query).map((i) => i.name);
describe("icon catalogue", () => {
  it("lists every public icon once, in a known category", () => {
    expect(catalog.length).toBe(538);
    expect(new Set(catalog.map((i) => i.name)).size).toBe(catalog.length);
    for (const category of iconCategories)
      expect(catalog.some((i) => i.category === category)).toBe(true);
  });
  it("finds icons by synonym, name and category", () => {
    expect(names("trash")).toContain("Delete02Icon");
    expect(names("wallet")).toContain("wallet");
    expect(names("money")).toContain("wallet");
    expect(
      searchIcons(catalog, "", "Finance").every(
        (i) => i.category === "Finance",
      ),
    ).toBe(true);
  });
  it("produces public imports", () => {
    expect(iconUsage({ kind: "core", name: "home" }, { size: 20 })).toEqual({
      importStatement: 'import { Icon } from "@orrb/pulse-icons";',
      usage: '<Icon name="home" size={20} />',
    });
  });
  it("bundles only the icon that is imported", async () => {
    const result = await build({
      stdin: {
        contents: 'export { Home01Icon } from "./packages/icons/src/index.ts";',
        resolveDir: process.cwd(),
      },
      bundle: true,
      minify: true,
      write: false,
      format: "esm",
      packages: "external",
    });
    expect(result.outputFiles[0]!.contents.length).toBeLessThan(12_000);
  });
});
