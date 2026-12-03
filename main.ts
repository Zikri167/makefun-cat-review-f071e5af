import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line: string =
  "Polite, warm, highly trainable; he now hesitates at every doorway to check whether I want it open, as one should.";

function writeEntry(): void {
  const text: string = line + "\n";
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    const programDir: string = dirname(fileURLToPath(import.meta.url));
    writeFileSync(join(programDir, "entry.txt"), text, "utf8");
  }
}

writeEntry();
