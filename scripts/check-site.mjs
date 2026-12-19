import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, sep } from "node:path";
import { HOBBIES, NAV } from "../src/data/content.js";
import { thumbPhotoPath } from "../src/lib/gallery.js";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const files = new Set(readdirSync(dist, { recursive: true }).map((p) => p.split(sep).join("/")));
const read = (name) => readFileSync(join(dist, name), "utf8");
const html = read("index.html");
const site = JSON.parse(read("site.config.json"));
const manifest = JSON.parse(read("gallery-manifest.json"));
assert.ok(html.includes('content="' + site.url + site.ogImage + '"'));
assert.ok(html.includes('rel="canonical" href="' + site.url + '/"'));
assert.ok(!html.includes("unpkg.com"));
const journey = [...files].find((path) => /^assets\/journey-[\w-]+\.js$/.test(path));
const renderer = [...files].find((path) => /^assets\/three-[\w-]+\.js$/.test(path));
const main = html.match(/<script type="module"[^>]*src="\/(assets\/index-[\w-]+\.js)"/)?.[1];
assert.ok(main && journey && renderer, "Missing profile, gallery or Three.js bundle");
assert.ok(read(main).includes(journey.slice(7)), "Scene is unreachable");
assert.ok(read(journey).includes(renderer.slice(7)), "Scene renderer was not linked");
assert.ok(!html.includes(renderer), "Loading Three.js before the WebGL availability check");
assert.match(html, /id="night-sky"[^>]+nocturne-[\w-]+\.webp/);
assert.equal(manifest.items.length, manifest.count);
assert.equal(new Set(manifest.items.map((x) => x.id)).size, manifest.count);
assert.equal(new Set(NAV.map((n) => n.id)).size, NAV.length);
const assets = [
  site.ogImage.slice(1),
  ...Array.from(html.matchAll(/(?:href|src)="\/(assets\/[^"]+)"/g), (m) => m[1]),
  ...HOBBIES.map((h) => thumbPhotoPath(h.photo)),
  "assets/avatar-silver.webp",
  "assets/three-LICENSE.txt",
  "assets/avatar-winter.webp",
  "assets/avatar.jpg",
  "assets/avatar-alt.jpg",
  ...["silver", "winter", "peach", "classic"].map((n) => "assets/avatar-" + n + "-thumb.webp"),
  "assets/showcase/chat-products/cover.jpg",
  "assets/showcase/chat-products/product-showcase.mp4",
];
for (const item of manifest.items) {
  assert.ok(manifest.folderOrder.includes(item.category), item.category);
  assets.push(item.thumb || thumbPhotoPath(item.path));
}
for (const file of assets) assert.ok(files.has(file), "Missing asset or case mismatch: " + file);
console.log(
  "Verified production metadata and assets for",
  manifest.count,
  "photos and",
  HOBBIES.length,
  "hobbies.",
);
