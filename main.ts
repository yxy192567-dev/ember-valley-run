// Ember Valley Run — entry point (Node 22+).
// The playable game is the static site under game/ (open game/index.html in a
// desktop browser; it runs offline with no network requests).
// Running this file verifies the submission bundle is complete.
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const required = [
  "game/index.html",
  "screenshots/01-takeoff.png",
  "screenshots/02-ring.png",
  "screenshots/03-valley.png",
  "screenshots/04-landing.png",
  "README.md",
  "LICENSE",
];

let ok = true;
for (const rel of required) {
  const p = join(root, rel);
  const present = existsSync(p) && statSync(p).size > 0;
  console.log(`${present ? "ok  " : "MISS"} ${rel}`);
  if (!present) ok = false;
}
console.log(
  ok
    ? "Ember Valley Run bundle complete. Play: open game/index.html in Chrome."
    : "Bundle incomplete — see MISS lines above.",
);
if (!ok) process.exitCode = 1;
