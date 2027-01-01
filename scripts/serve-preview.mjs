import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
const root = resolve("apps/playground/storybook-web-dist");
const types = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".tsx": "text/plain",
  ".ts": "text/plain",
  ".json": "application/json",
  ".css": "text/css",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".jpg": "image/jpeg",
};
createServer((req, res) => {
  try {
    const path = resolve(
      root,
      "." +
        decodeURIComponent(
          new URL(req.url ?? "/", "http://localhost").pathname,
        ),
    );
    const file = path === root ? resolve(root, "index.html") : path;
    if (!file.startsWith(root + sep) || !statSync(file).isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, {
      "Content-Type": types[extname(file)] ?? "application/octet-stream",
    });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(8765, "127.0.0.1", () =>
  console.log("Local preview: http://127.0.0.1:8765"),
);
