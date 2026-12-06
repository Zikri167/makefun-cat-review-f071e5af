import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I gave her my slow blink, a cat's highest rating, and she blinked back like a nervous intern: training continues.";

const programDir = dirname(fileURLToPath(import.meta.url));

if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line of 1-120 characters");
}

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  } catch {
    writeFileSync(join(programDir, "entry.txt"), ENTRY + "\n", "utf8");
  }
}

writeEntry();
