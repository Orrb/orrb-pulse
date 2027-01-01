import ts from "typescript";
import prettier from "prettier";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const records = [];
for (const pkg of ["pulse", "ride-components", "charts", "icons"]) {
  const scan = (dir) => {
    for (const f of readdirSync(dir, { withFileTypes: true })) {
      const file = dir + "/" + f.name;
      if (f.isDirectory()) scan(file);
      else if (
        /\.tsx?$/.test(file) &&
        !/reference-icon-(exports|glyphs)\.ts$/.test(file)
      ) {
        const sf = ts.createSourceFile(
          file,
          readFileSync(file, "utf8"),
          ts.ScriptTarget.Latest,
          true,
        );
        for (const s of sf.statements) {
          if (ts.getJSDocTags(s).some((tag) => tag.tagName.text === "internal"))
            continue;
          if (!s.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
            continue;
          if (ts.isFunctionDeclaration(s) || ts.isClassDeclaration(s)) {
            const name = s.name?.text;
            if (name && name !== "IconThemeProvider" && /^[A-Z]/.test(name))
              records.push({ name, pkg, file, kind: "implementation" });
          } else if (ts.isVariableStatement(s))
            for (const d of s.declarationList.declarations) {
              const name = d.name.getText(sf);
              if (!/^[A-Z]/.test(name)) continue;
              records.push({
                name,
                pkg,
                file,
                kind: ts.isIdentifier(d.initializer)
                  ? "shared alias: " + d.initializer.text
                  : "implementation",
              });
            }
        }
      }
    }
  };
  scan("packages/" + pkg + "/src");
}
records.sort(
  (a, b) => a.pkg.localeCompare(b.pkg) || a.name.localeCompare(b.name),
);
writeFileSync(
  "docs/component-index.json",
  JSON.stringify(records, null, 2) + "\n",
);
writeFileSync(
  "docs/COMPONENTS.md",
  await prettier.format(
    "# Public component index\n\nGenerated from TypeScript declarations. Includes intentional shared aliases and screen templates, not independent widget counts. Visual support is inherited from shared primitives; platform behavior and per-component tests are not implied by export. See verification report.\n\n| Component | Package | Implementation | Source | Native verification |\n|---|---|---|---|---|\n" +
      records
        .map(
          (r) =>
            "| " +
            r.name +
            " | " +
            {
              pulse: "@orrb/pulse",
              "ride-components": "@orrb/pulse-rides",
              charts: "@orrb/pulse-charts",
              icons: "@orrb/pulse-icons",
            }[r.pkg] +
            " | " +
            r.kind +
            " | `" +
            r.file +
            "` | Pending device tests |",
        )
        .join("\n") +
      "\n",
    { parser: "markdown" },
  ),
);
console.log(records.length + " component names");
