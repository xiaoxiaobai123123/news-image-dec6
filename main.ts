// News image entry — Sunday 6 December 2026.
// Writes the bundled front-page image (entry.png) into the output
// directory the grader provides. Node 22, standard library only:
// no network access and no clock, so repeated runs produce identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = resolve(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Size sanity check: a short write must fail loudly, not silently pass.
const expected = statSync(source).size;
const actual = statSync(target).size;
if (actual !== expected) {
  throw new Error(
    `entry.png copy is ${actual} bytes, expected ${expected} bytes — write may be truncated`,
  );
}

// Byte-for-byte check: the output must be the bundled image, exactly.
if (!readFileSync(target).equals(readFileSync(source))) {
  throw new Error("entry.png copy differs from the bundled image");
}

console.log(`wrote ${target} (${actual} bytes)`);
