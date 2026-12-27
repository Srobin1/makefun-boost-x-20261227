// Entry manifest reader for the Boost X round of 27 Dec 2026.
// Node 22, standard library only. Reads POSTS.json next to this file and
// prints each entered post with its slot, so the manifest can be eyeballed
// before the entry is submitted.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "POSTS.json");

interface Manifest {
  posts: string[];
}

function loadManifest(path: string): Manifest {
  const raw = readFileSync(path, "utf8");
  const parsed = JSON.parse(raw) as Manifest;
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts array");
  }
  return parsed;
}

function isPostUrl(value: string): boolean {
  return /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(value);
}

const manifest = loadManifest(manifestPath);
console.log(`Boost X 2026-12-27 entry: ${manifest.posts.length} post(s)`);
manifest.posts.forEach((post, index) => {
  const mark = isPostUrl(post) ? "ok" : "CHECK";
  console.log(`  slot ${index + 1} [${mark}] ${post}`);
});
if (manifest.posts.some((post) => !isPostUrl(post))) {
  process.exitCode = 1;
}
