#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { PulseRegistry, RegistryError } from "./registry.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot =
  process.env.PULSE_REPO_ROOT ?? path.resolve(here, "..", "..", "..");
let registry: PulseRegistry | undefined;
const getRegistry = (): PulseRegistry =>
  (registry ??= new PulseRegistry(repoRoot));

type ToolResult = {
  content: { type: "text"; text: string }[];
  isError?: boolean;
};
let requestCounter = 0;

const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
});
const failure = (code: string, message: string): ToolResult => ({
  isError: true,
  content: [
    { type: "text", text: JSON.stringify({ error: { code, message } }) },
  ],
});
const pageSchema = {
  offset: z.number().int().min(0).default(0),
  limit: z.number().int().min(1).max(500).default(100),
};

function log(entry: Record<string, unknown>): void {
  console.error(JSON.stringify({ time: new Date().toISOString(), ...entry }));
}

function run(tool: string, handler: () => ToolResult): ToolResult {
  const requestId = ++requestCounter;
  const started = performance.now();
  const durationMs = () => Math.round(performance.now() - started);
  try {
    const result = handler();
    log({
      requestId,
      tool,
      durationMs: durationMs(),
      outcome: result.isError ? "rejected" : "ok",
    });
    return result;
  } catch (error) {
    const code = error instanceof RegistryError ? error.code : "INTERNAL";
    const message = error instanceof Error ? error.message : "Unknown error";
    log({ requestId, tool, durationMs: durationMs(), outcome: "error", code });
    return failure(code, message);
  }
}

const server = new McpServer({ name: "orrb-pulse", version: "0.4.0" });

server.registerTool(
  "list_components",
  {
    description:
      "List components exported from @orrb/pulse with category, description, and deprecation status. Supports query filtering and offset/limit pagination.",
    inputSchema: z.object({
      query: z.string().max(100).optional(),
      ...pageSchema,
    }),
  },
  async ({ query, offset, limit }) =>
    run("list_components", () =>
      text(getRegistry().listComponents(query, offset, limit)),
    ),
);

server.registerTool(
  "get_component_props",
  {
    description:
      "Return the public props of a @orrb/pulse component, read from its TypeScript definition. Inherited React Native props are omitted unless includeInherited is true.",
    inputSchema: z.object({
      name: z.string().min(1).max(100),
      includeInherited: z.boolean().default(false),
    }),
  },
  async ({ name, includeInherited }) =>
    run("get_component_props", () => {
      const props = getRegistry().getComponentProps(name, includeInherited);
      return props
        ? text({ name, props })
        : failure(
            "NOT_FOUND",
            'Component "' + name + '" is not exported from @orrb/pulse.',
          );
    }),
);

server.registerTool(
  "list_icons",
  {
    description:
      "List every icon in @orrb/pulse-icons: core names for the Icon component, then individually exported icons. Supports query filtering and offset/limit pagination.",
    inputSchema: z.object({
      query: z.string().max(100).optional(),
      ...pageSchema,
    }),
  },
  async ({ query, offset, limit }) =>
    run("list_icons", () =>
      text(getRegistry().listIcons(query, offset, limit)),
    ),
);

server.registerTool(
  "get_icon_import",
  {
    description:
      "Return the import and usage for an icon name that exists in the Pulse icon registry.",
    inputSchema: z.object({ name: z.string().min(1).max(100) }),
  },
  async ({ name }) =>
    run("get_icon_import", () => {
      if (!getRegistry().hasIcon(name)) {
        return failure(
          "NOT_FOUND",
          'Icon "' +
            name +
            '" is not in the Pulse icon registry. Use list_icons to search.',
        );
      }
      const core = getRegistry().isCoreIcon(name);
      const symbol = core ? "Icon" : name;
      return text({
        import: "import { " + symbol + ' } from "@orrb/pulse-icons";',
        usage: core ? '<Icon name="' + name + '" />' : "<" + name + " />",
      });
    }),
);

try {
  getRegistry();
} catch (error) {
  log({
    event: "startup_failed",
    repoRoot,
    message: error instanceof Error ? error.message : String(error),
  });
  process.exit(1);
}

process.on("SIGINT", () => process.exit(0));
process.on("SIGTERM", () => process.exit(0));

const transport = new StdioServerTransport();
await server.connect(transport);
console.error(
  "orrb-pulse MCP server running on stdio (repo: " + repoRoot + ")",
);
