/**
 * Entrypoint for Word Heist.
 *
 * Modes:
 * - Batch (MAKEFUN_OUTPUT_DIR set): writes index.html into MAKEFUN_OUTPUT_DIR (mode 0o644), prints "wrote index.html", and exits 0.
 * - Print (--print): writes index.html to stdout and exits 0 without starting a server.
 * - Server (default): serves index.html at "/" (plus "/healthz" and JSON 404) over HTTP on 127.0.0.1:$PORT (default 3000).
 */

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HTML_PATH: string = fileURLToPath(new URL("./index.html", import.meta.url));
const HOST = "127.0.0.1";
const DEFAULT_PORT = 3000;

function parsePort(raw: string | undefined): number {
  if (raw === undefined || raw === "") {
    return DEFAULT_PORT;
  }
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 65535) {
    throw new Error(`Invalid PORT: ${raw}`);
  }
  return parsed;
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function main(): void {
  const html: string = readFileSync(HTML_PATH, "utf8");
  const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDir !== undefined && outputDir !== "") {
    mkdirSync(outputDir, { recursive: true });
    const outPath: string = join(outputDir, "index.html");
    writeFileSync(outPath, html, "utf8");
    chmodSync(outPath, 0o644);
    process.stdout.write("wrote index.html\n", (): void => {
      process.exit(0);
    });
    return;
  }

  if (process.argv.slice(2).includes("--print")) {
    process.stdout.write(html, (): void => {
      process.exit(0);
    });
    return;
  }

  const port: number = parsePort(process.env.PORT);

  const server = createServer((req: IncomingMessage, res: ServerResponse): void => {
    const pathname: string = (req.url ?? "/").split("?")[0];

    if (pathname === "/") {
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": Buffer.byteLength(html),
      });
      res.end(html);
      return;
    }

    if (pathname === "/healthz") {
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 404, { error: "Not Found" });
  });

  server.listen(port, HOST, (): void => {
    const address = server.address();
    const listeningPort: number = typeof address === "object" && address !== null ? address.port : port;
    console.log(`word-heist listening on http://${HOST}:${listeningPort}`);
  });
}

main();
