// Prints the four quote links entered in the make.fun Boost X bounty
// for the round of 27 December 2026, taken from POSTS.json beside it.
// Plain Node 22 standard library; nothing here reaches the network.

import { readFileSync } from "node:fs";

const manifest = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(manifest, "utf8")) as {
  posts?: unknown;
};

const raw = Array.isArray(parsed.posts) ? parsed.posts : [];
const links = raw.filter(
  (value): value is string => typeof value === "string" && value !== "",
);

if (links.length === 0) {
  console.error("No quote links recorded in POSTS.json yet.");
  process.exit(1);
}

console.log(`Boost X entry, 27 Dec 2026 round: ${links.length} post(s)`);
for (const [index, link] of links.entries()) {
  console.log(`${index + 1}. ${link}`);
}
console.log("Closes 03:00 on 29 Dec 2026, Asia/Bangkok.");
