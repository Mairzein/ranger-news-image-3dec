// RANGER.CO — News Image 3 December 2026, Entry 4.
// The submitted artwork travels with this program: it copies the bundled
// front page into the output folder and prints what it delivered.
// Run with: node main.ts
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const bundledPage = join(here, "entry.png");
const outputFolder = join(here, "output");
const deliveredPage = join(outputFolder, "entry.png");

function ensureOutputFolder(): void {
  if (!existsSync(outputFolder)) {
    mkdirSync(outputFolder, { recursive: true });
  }
}

function deliverPage(): number {
  ensureOutputFolder();
  if (!existsSync(bundledPage)) {
    throw new Error("bundled front page is missing");
  }
  copyFileSync(bundledPage, deliveredPage);
  if (!existsSync(deliveredPage)) {
    throw new Error("delivered front page did not appear");
  }
  return statSync(deliveredPage).size;
}

const copiedBytes = deliverPage();
console.log(`front page delivered: ${deliveredPage} (${copiedBytes} bytes)`);
