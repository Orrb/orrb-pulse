# @orrb/pulse-mcp

A read-only Model Context Protocol (MCP) server for the ORRB Pulse Design System. It lets an MCP-compatible coding assistant discover Pulse components, read their real TypeScript props, and find valid Pulse icon names.

All data is read from the Pulse source code at runtime through the TypeScript compiler API. Nothing is hardcoded, so the server reflects the repository as it is.

## Requirements

- Node.js 20 or later.
- A local checkout of the ORRB Pulse monorepo.
- The workspace dependencies installed with `npm install` from the repository root.

## Build and run

From the repository root:

```bash
npm install
npm run build:packages    # compiles packages/mcp-server to dist/
npm run mcp:start         # starts the server on stdio
```

The server talks MCP over stdin and stdout. Its logs go to stderr, so they never interfere with protocol messages.

## Configuration

| Variable          | Default                                                        | Purpose                                                 |
| ----------------- | -------------------------------------------------------------- | ------------------------------------------------------- |
| `PULSE_REPO_ROOT` | The repository root, derived from the compiled file's location | Path to the ORRB Pulse monorepo whose sources are read. |

If the Pulse entry points are missing, the server logs a `startup_failed` event on stderr and exits with code 1. Set `PULSE_REPO_ROOT` to the repository root and try again.

## Connecting a client

These examples have not been verified against each client. Check your client's MCP documentation if a field is rejected.

**VS Code** (`.vscode/mcp.json` in your application repository):

```json
{
  "servers": {
    "orrb-pulse": {
      "type": "stdio",
      "command": "node",
      "args": ["<path-to-repo>/packages/mcp-server/dist/index.js"],
      "env": { "PULSE_REPO_ROOT": "<path-to-repo>" }
    }
  }
}
```

**Cursor** (`.cursor/mcp.json`) and **Claude Code** (`.mcp.json`) take the same command, arguments, and environment under an `mcpServers` key.

Replace `<path-to-repo>` with the absolute path to the Pulse repository, using forward slashes on Windows.

## Tools

All tools are read-only.

### `list_components`

Lists components exported from `@orrb/pulse`.

| Parameter | Type             | Default | Notes                                                   |
| --------- | ---------------- | ------- | ------------------------------------------------------- |
| `query`   | string, optional | none    | Case-insensitive substring match on the component name. |
| `offset`  | integer ≥ 0      | `0`     | Pagination offset.                                      |
| `limit`   | integer 1–500    | `100`   | Page size.                                              |

Returns `items` (each with `name`, `category`, `file`, `description`, `deprecated`, `aliasOf`), plus `total`, `offset`, `limit`, and `nextOffset`. `aliasOf` is the canonical component name for re-exports such as `View`, and `null` otherwise. `nextOffset` is `null` on the last page.

### `get_component_props`

Returns the props of one component, read from its TypeScript definition.

| Parameter          | Type             | Default | Notes                                                          |
| ------------------ | ---------------- | ------- | -------------------------------------------------------------- |
| `name`             | string, required | none    | Exact export name, such as `Button`.                           |
| `includeInherited` | boolean          | `false` | When `true`, includes props inherited from React Native types. |

Returns `name` and `props`. Each prop has `name`, `type`, `optional`, `description`, and `deprecated`.

### `list_icons`

Lists icon names accepted by the `Icon` component.

| Parameter | Type             | Default | Notes                             |
| --------- | ---------------- | ------- | --------------------------------- |
| `query`   | string, optional | none    | Case-insensitive substring match. |
| `offset`  | integer ≥ 0      | `0`     | Pagination offset.                |
| `limit`   | integer 1–500    | `100`   | Page size.                        |

Returns a page of icon names in the same shape as `list_components`, with `items` as a list of strings.

### `get_icon_import`

Returns the import and usage for one icon name.

| Parameter | Type             | Notes                           |
| --------- | ---------------- | ------------------------------- |
| `name`    | string, required | Must be a registered icon name. |

Returns `import` (`import { Icon } from "@orrb/pulse";`) and `usage` (`<Icon name="..." />`).

## Errors

Failures are returned as tool results with `isError: true`. The text is JSON of the form:

```json
{ "error": { "code": "NOT_FOUND", "message": "..." } }
```

| Code        | Meaning                                                         |
| ----------- | --------------------------------------------------------------- |
| `NOT_FOUND` | The component or icon name does not exist.                      |
| `INTERNAL`  | An unexpected failure. Check the stderr log for the request ID. |

Schema violations, such as `limit: 0`, are rejected before the handler runs, with a message describing the invalid argument.

## Logs

Each tool call writes one JSON line to stderr:

```json
{
  "time": "...",
  "requestId": 3,
  "tool": "list_components",
  "durationMs": 87,
  "outcome": "ok"
}
```

`outcome` is `ok`, `rejected` (a not-found or other expected failure), or `error`. Logs contain no source code.

## Limitations

- **Read-only.** The server cannot modify files, install packages, or migrate code. Write tools are not implemented.
- **No MCP resources, prompts, or HTTP transport.** Only the stdio transport is available.
- **Alias exports are flagged.** Components re-exported under a second name, such as `View`, have `aliasOf` set to the canonical name (`Box`). Prefer the canonical name when generating code.
- **Descriptions depend on JSDoc.** Most components have no description until they are documented in the source.
- **Deprecation detection is untested.** The `deprecated` flag reads `@deprecated` JSDoc tags, but no Pulse component uses one yet.
- **Defaults and variants are not extracted.** Props show types only, not default values or the supported variant list.
- **Reference catalogues are excluded.** Files matching `reference-*.tsx` are demo catalogues and are not listed.
- **Not verified with live clients.** The server has been tested with a direct JSON-RPC stdio session, not with VS Code, Cursor, or Claude Code.
- **No repository test suite.** Verification was done with temporary scripts outside the repository.
