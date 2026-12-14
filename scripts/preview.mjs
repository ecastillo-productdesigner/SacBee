import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";

const root = new URL("../site/", import.meta.url);
const port = Number(process.env.PORT ?? 4178);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    const file = pathname.endsWith("/") ? pathname + "index.html" : pathname;
    const target = new URL("." + file, root);
    const contentType = contentTypes[extname(file)];
    if (!target.href.startsWith(root.href) || !contentType) {
      response.writeHead(404).end("File not found");
      return;
    }
    const content = await readFile(target);
    response.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-store" });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch {
    response.writeHead(404).end("File not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`SacBee preview: http://127.0.0.1:${port}/`);
});
