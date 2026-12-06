import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Three stars: he installed a working cat flap and still hasn't grasped I hired him as my doorman, not the hole.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  const here = dirname(fileURLToPath(import.meta.url));
  writeFileSync(join(here, "entry.txt"), line + "\n", "utf8");
}
