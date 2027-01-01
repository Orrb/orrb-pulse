import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "apps/playground/storybook-public";
type RecordEntry = {
  id: string;
  name: string;
  title: string;
  variants: number;
};
const catalog = JSON.parse(
  readFileSync(join(root, "catalog.json"), "utf8"),
) as RecordEntry[];
describe("public Storybook catalogue", () => {
  it("has unique component IDs and a metadata file for every entry", () => {
    expect(catalog.length).toBeGreaterThan(500);
    expect(new Set(catalog.map((record) => record.id)).size).toBe(
      catalog.length,
    );
    expect(readdirSync(join(root, "components")).length).toBe(catalog.length);
    for (const record of catalog)
      expect(existsSync(join(root, "components", record.id + ".json"))).toBe(
        true,
      );
  });
  it("does not publish implementation files or file URLs", () => {
    expect(existsSync(join(root, "source"))).toBe(false);
    for (const entry of catalog) {
      const doc = JSON.parse(
        readFileSync(join(root, "components", entry.id + ".json"), "utf8"),
      );
      expect(doc).not.toHaveProperty("files");
      expect(doc.examples[0].storyKey).toBe("playground");
      expect(doc.api).toBeInstanceOf(Array);
    }
  });
  it("preserves bookmarked component IDs after reorganizing titles", () => {
    expect(catalog.find((record) => record.name === "Accordion")).toMatchObject(
      {
        id: "molecules-display-accordion",
        title: "Molecules/Disclosure/Accordion",
      },
    );
    expect(catalog.find((record) => record.name === "Button")).toMatchObject({
      id: "atoms-actions-button",
      title: "Atoms/Actions/Button",
    });
  });
});
