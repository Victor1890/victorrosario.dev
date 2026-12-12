import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const EASY = [".next", ".next-dev", "build"];
const ALL = [...EASY, "node_modules", "pnpm-lock.yaml"];

const mode = process.argv[2] ?? "easy";
if (mode !== "easy" && mode !== "all") {
  console.error(`Unknown mode "${mode}". Use "easy" or "all".`);
  process.exit(1);
}

const root = process.cwd();
const targets = mode === "all" ? ALL : EASY;

for (const target of targets) {
  // force: ignore missing paths. maxRetries: Windows locks files briefly (EBUSY/EPERM).
  await rm(resolve(root, target), {
    recursive: true,
    force: true,
    maxRetries: 3,
    retryDelay: 100,
  });
  console.log(`removed ${target}`);
}

if (mode === "all") console.log("Done. Run `pnpm install` to restore dependencies.");
