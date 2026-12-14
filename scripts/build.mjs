import assert from "node:assert/strict";
import { cp, readdir, readFile, rm, stat } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const source = new URL("../site/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
const sourcePath = fileURLToPath(source);

const entries = await readdir(source, { recursive: true });
const pages = entries.filter((entry) => extname(entry) === ".html");

for (const page of pages) {
  const path = join(sourcePath, page);
  const url = pathToFileURL(path);
  const text = await readFile(path, "utf8");
  const references = text.matchAll(/\b(?:href|src)="([^"]+)"/g);

  for (const [, reference] of references) {
    const target = new URL(reference, url);
    if (target.protocol !== "file:") continue;
    assert.ok(fileURLToPath(target).startsWith(sourcePath), `Asset outside site: ${page} → ${reference}`);

    const info = await stat(target);
    const localFile = info.isDirectory() ? new URL("index.html", target) : target;
    assert.ok((await stat(localFile)).isFile(), `Missing file: ${page} → ${reference}`);

    if (target.hash && localFile.pathname.endsWith(".html")) {
      const destination = await readFile(localFile, "utf8");
      assert.ok(destination.includes(`id="${target.hash.slice(1)}"`), `Missing anchor: ${page} → ${reference}`);
    }
  }
}

await rm(output, { force: true, recursive: true });
await cp(source, output, { recursive: true });
console.log(`Built dist/ and checked local references on ${pages.length} pages.`);
