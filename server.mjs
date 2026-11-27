import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, relative, isAbsolute, sep } from "node:path";
import { fileURLToPath } from "node:url";

const directory = fileURLToPath(new URL("./dist/", import.meta.url));
const host = "127.0.0.1";
const port = Number(process.env.PORT || 3003);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
  } catch {
    response.writeHead(400).end("Invalid request");
    return;
  }

  const file = resolve(directory, "." + (pathname === "/" ? "/index.html" : pathname));
  const pathFromRoot = relative(directory, file);
  if (pathFromRoot === ".." || pathFromRoot.startsWith(".." + sep) || isAbsolute(pathFromRoot)) {
    response.writeHead(404).end("Page not found");
    return;
  }

  try {
    const content = await readFile(file);

    response.writeHead(200, {
      "Content-Type": contentTypes[extname(file)] || "application/octet-stream",
      "Content-Length": content.length,
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    }).end(request.method === "HEAD" ? undefined : content);
  } catch (error) {
    if (["ENOENT", "EISDIR", "ENOTDIR"].includes(error.code)) {
      response.writeHead(404).end("Page not found");
      return;
    }

    console.error(error);
    response.writeHead(500).end("Unable to read the requested file");
  }
});

server.listen(port, host, () => {
  console.log("Road to Legacy 3.0 is running at http://" + host + ":" + server.address().port);
});


