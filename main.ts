import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I died at 12% because at 9:41 you told Mia 'five more minutes' — 214 reels ago. One of us keeps promises.";

// Gate: entry.txt must be 1-140 characters, one line.
const LIMIT = 140;

if (ENTRY.length > LIMIT) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${LIMIT}.`);
}

const fallbackDir = join(dirname(fileURLToPath(import.meta.url)), "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`${ENTRY.length}/${LIMIT} characters`);
console.log(ENTRY);
