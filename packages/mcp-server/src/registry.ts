import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

export type ComponentSummary = {
  name: string;
  category: string;
  file: string;
  description: string;
  deprecated: boolean;
  aliasOf: string | null;
};
export type PropSummary = {
  name: string;
  type: string;
  optional: boolean;
  description: string;
  deprecated: boolean;
};
export type Page<T> = {
  items: T[];
  total: number;
  offset: number;
  limit: number;
  nextOffset: number | null;
};

export class RegistryError extends Error {
  constructor(
    readonly code: "SOURCE_MISSING" | "NO_ENTRY_SYMBOL",
    message: string,
  ) {
    super(message);
    this.name = "RegistryError";
  }
}

type ComponentRecord = {
  name: string;
  signature: ts.Signature;
  decl: ts.Declaration;
  file: string;
  description: string;
  deprecated: boolean;
  aliasOf: string | null;
};

const PULSE_ENTRY = "packages/pulse/src/index.ts";
const ICONS_ENTRY = "packages/icons/src/index.ts";
const MAX_TYPE_LENGTH = 240;
/** Reference files are demo catalogues, not public API. */
const REFERENCE_FILE = /\/reference-[^/]+\.tsx$/;

/** Derives component and icon metadata from the Pulse TypeScript sources. */
export class PulseRegistry {
  private readonly program: ts.Program;
  private readonly checker: ts.TypeChecker;
  private readonly pulseModule: ts.Symbol;
  private readonly iconsModule: ts.Symbol;
  private components?: ComponentRecord[];

  constructor(private readonly root: string) {
    const pulseEntry = path.join(root, PULSE_ENTRY);
    const iconsEntry = path.join(root, ICONS_ENTRY);
    for (const entry of [pulseEntry, iconsEntry]) {
      if (!fs.existsSync(entry)) {
        throw new RegistryError(
          "SOURCE_MISSING",
          "Pulse source entry not found: " + entry,
        );
      }
    }
    this.program = ts.createProgram({
      rootNames: [pulseEntry, iconsEntry],
      options: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        jsx: ts.JsxEmit.ReactJSX,
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        paths: {
          "@orrb/pulse": [pulseEntry],
          "@orrb/pulse-designkit": [
            path.join(root, "packages/design-kit/src/index.ts"),
          ],
          "@orrb/pulse-icons": [iconsEntry],
        },
      },
    });
    this.checker = this.program.getTypeChecker();
    this.pulseModule = this.moduleSymbol(pulseEntry);
    this.iconsModule = this.moduleSymbol(iconsEntry);
  }

  listComponents(
    query: string | undefined,
    offset: number,
    limit: number,
  ): Page<ComponentSummary> {
    const matched = this.componentExports().filter((c) =>
      matches(c.name, query),
    );
    const items = matched.slice(offset, offset + limit).map((c) => ({
      name: c.name,
      category: this.categoryOf(c.file),
      file: this.relative(c.file),
      description: c.description,
      deprecated: c.deprecated,
      aliasOf: c.aliasOf,
    }));
    return page(items, matched.length, offset, limit);
  }

  getComponentProps(
    name: string,
    includeInherited: boolean,
  ): PropSummary[] | undefined {
    const component = this.componentExports().find((c) => c.name === name);
    if (!component) return undefined;
    const [param] = component.signature.getParameters();
    if (!param) return [];
    const propsType = this.checker.getTypeOfSymbolAtLocation(
      param,
      component.decl,
    );
    return propsType
      .getProperties()
      .filter((prop) => includeInherited || this.isDeclaredInPulse(prop))
      .map((prop) => ({
        name: prop.getName(),
        optional: (prop.flags & ts.SymbolFlags.Optional) !== 0,
        type: this.typeText(
          this.checker.getTypeOfSymbolAtLocation(prop, component.decl),
        ),
        description: this.docOf(prop),
        deprecated: this.isDeprecated(prop),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  listIcons(
    query: string | undefined,
    offset: number,
    limit: number,
  ): Page<string> {
    const matched = this.iconNames().filter((icon) => matches(icon, query));
    return page(
      matched.slice(offset, offset + limit),
      matched.length,
      offset,
      limit,
    );
  }

  hasIcon(name: string): boolean {
    return this.iconNames().includes(name);
  }

  private moduleSymbol(file: string): ts.Symbol {
    const sourceFile = this.program.getSourceFile(file);
    const symbol = sourceFile && this.checker.getSymbolAtLocation(sourceFile);
    if (!symbol) {
      throw new RegistryError(
        "NO_ENTRY_SYMBOL",
        "No module symbol for Pulse entry: " + file,
      );
    }
    return symbol;
  }

  private isDeclaredInPulse(prop: ts.Symbol): boolean {
    return (prop.declarations ?? []).some(
      (d) => !d.getSourceFile().fileName.includes("/node_modules/"),
    );
  }

  private resolve(symbol: ts.Symbol): ts.Symbol {
    return symbol.flags & ts.SymbolFlags.Alias
      ? this.checker.getAliasedSymbol(symbol)
      : symbol;
  }

  private componentExports(): ComponentRecord[] {
    if (this.components) return this.components;
    const result: ComponentRecord[] = [];
    for (const exported of this.checker.getExportsOfModule(this.pulseModule)) {
      if (!/^[A-Z]/.test(exported.name)) continue;
      const target = this.resolve(exported);
      const decl = target.valueDeclaration ?? target.declarations?.[0];
      if (!decl) continue;
      if (REFERENCE_FILE.test(decl.getSourceFile().fileName)) continue;
      const [signature] = this.checker
        .getTypeOfSymbolAtLocation(target, decl)
        .getCallSignatures();
      if (!signature) continue;
      result.push({
        name: exported.name,
        signature,
        decl,
        file: decl.getSourceFile().fileName,
        description: this.docOf(target),
        deprecated: this.isDeprecated(target),
        aliasOf: this.aliasOf(decl),
      });
    }
    this.components = result.sort((a, b) => a.name.localeCompare(b.name));
    return this.components;
  }

  private aliasOf(decl: ts.Declaration): string | null {
    return ts.isVariableDeclaration(decl) &&
      decl.initializer &&
      ts.isIdentifier(decl.initializer)
      ? decl.initializer.text
      : null;
  }

  private docOf(symbol: ts.Symbol): string {
    return ts
      .displayPartsToString(symbol.getDocumentationComment(this.checker))
      .trim();
  }

  private isDeprecated(symbol: ts.Symbol): boolean {
    return symbol
      .getJsDocTags(this.checker)
      .some((tag) => tag.name === "deprecated");
  }

  /** Core names used with Icon; the rest are individually exported components. */
  isCoreIcon(name: string): boolean {
    return this.literalsOf("IconName").includes(name);
  }

  private iconNames(): string[] {
    return [
      ...this.literalsOf("IconName"),
      ...this.literalsOf("ReferenceIconName"),
    ];
  }

  private literalsOf(typeName: string): string[] {
    const exported = this.checker
      .getExportsOfModule(this.iconsModule)
      .find((symbol) => symbol.name === typeName);
    if (!exported) return [];
    const type = this.checker.getDeclaredTypeOfSymbol(this.resolve(exported));
    if (!type.isUnion()) return [];
    return type.types
      .flatMap((member) => (member.isStringLiteral() ? [member.value] : []))
      .sort((a, b) => a.localeCompare(b));
  }

  private categoryOf(file: string): string {
    const relative = this.relative(file);
    const folder = /\/components\/([^/]+)\//.exec(relative);
    return folder?.[1] ?? path.basename(relative, path.extname(relative));
  }

  private relative(file: string): string {
    return path.relative(this.root, file).split(path.sep).join("/");
  }

  private typeText(type: ts.Type): string {
    const text = this.checker.typeToString(
      type,
      undefined,
      ts.TypeFormatFlags.NoTruncation,
    );
    return text.length > MAX_TYPE_LENGTH
      ? text.slice(0, MAX_TYPE_LENGTH) + "..."
      : text;
  }
}

function matches(value: string, query: string | undefined): boolean {
  return !query || value.toLowerCase().includes(query.toLowerCase());
}

function page<T>(
  items: T[],
  total: number,
  offset: number,
  limit: number,
): Page<T> {
  const next = offset + items.length;
  return {
    items,
    total,
    offset,
    limit,
    nextOffset: next < total ? next : null,
  };
}
