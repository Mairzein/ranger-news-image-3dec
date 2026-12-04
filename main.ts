// RANGER.CO — News Image 3 December 2026, Entry 4, round 3.
// The grader runs this program where the bundle is read-only, so the
// delivered page goes to the directory the platform names, and only
// falls back to a folder beside this file when no directory is named.
// Run with: node main.ts
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const artwork = path.join(scriptDir, "entry.png");
const namedDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const publishDir = namedDir && namedDir.length > 0 ? namedDir : path.join(scriptDir, "output");
const publishedArtwork = path.join(publishDir, "entry.png");

function readyPublishDir(): void {
  fs.mkdirSync(publishDir, { recursive: true });
}

function publishArtwork(): number {
  if (!fs.existsSync(artwork)) {
    throw new Error("bundled artwork is not here");
  }
  readyPublishDir();
  fs.copyFileSync(artwork, publishedArtwork);
  if (!fs.existsSync(publishedArtwork)) {
    throw new Error("published artwork did not land");
  }
  return fs.statSync(publishedArtwork).size;
}

const publishedBytes = publishArtwork();
console.log(`artwork published: ${publishedArtwork} (${publishedBytes} bytes)`);
