import http from "node:http";
import https from "node:https";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = __dirname;

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
};

function sendError(response, statusCode, message) {
  response.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

async function serveStaticFile(requestUrl, response) {
  const requestedPath = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
  const safePath = path.normalize(path.join(root, requestedPath));

  if (!safePath.startsWith(root)) {
    sendError(response, 403, "Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(safePath);
    const ext = path.extname(safePath).toLowerCase();
    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream",
    });
    response.end(data);
  } catch {
    sendError(response, 404, "Not found");
  }
}

function proxyImage(requestUrl, response) {
  const source = requestUrl.searchParams.get("url");

  if (!source) {
    sendError(response, 400, "Missing image URL");
    return;
  }

  let sourceUrl;
  try {
    sourceUrl = new URL(source);
  } catch {
    sendError(response, 400, "Invalid image URL");
    return;
  }

  if (sourceUrl.protocol !== "https:" || sourceUrl.hostname !== "earth.usercontent.google.com") {
    sendError(response, 403, "Blocked image host");
    return;
  }

  https
    .get(
      sourceUrl,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 Codex Local Preview",
        },
      },
      (upstream) => {
        if (!upstream.statusCode || upstream.statusCode >= 400) {
          sendError(response, upstream.statusCode ?? 502, "Image unavailable");
          upstream.resume();
          return;
        }

        response.writeHead(200, {
          "Cache-Control": "public, max-age=3600",
          "Content-Type": upstream.headers["content-type"] ?? "image/png",
        });
        upstream.pipe(response);
      }
    )
    .on("error", () => {
      sendError(response, 502, "Proxy request failed");
    });
}

export function startServer({ host = "127.0.0.1", port = 4174 } = {}) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((request, response) => {
      const requestUrl = new URL(request.url ?? "/", `http://${host}:${port}`);

      if (requestUrl.pathname === "/proxy-image") {
        proxyImage(requestUrl, response);
        return;
      }

      serveStaticFile(requestUrl, response);
    });

    server.on("error", reject);
    server.listen(port, host, () => resolve(server));
  });
}

if (typeof process !== "undefined" && process.argv[1] === __filename) {
  startServer()
    .then(() => {
      console.log("Server running at http://127.0.0.1:4174");
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
