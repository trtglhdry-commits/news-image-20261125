// news-image-20261125 — "The World in One Day: 25 November 2026".
// Node 22, standard library only. The entry program writes exactly one
// summary image to /output/entry.png (or $MAKEFUN_OUTPUT_DIR outside the
// grader's container). The poster is a fixed, pre-rendered PNG checked in
// beside this file, so every run copies the same bytes: deterministic by
// construction, 1024x1024, well under the 1 MiB gate.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1024 * 1024;
const MAX_DIMENSION = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const source = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(source);

if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a PNG file');
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}
// IHDR chunk: width at bytes 16-19, height at bytes 20-23 (big-endian).
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

const written = statSync(target).size;
if (written !== bytes.length) {
  throw new Error(`wrote ${written} bytes, expected ${bytes.length}`);
}
// Byte-equality guard: the output must be the exact poster bytes, so two
// runs are byte-identical by construction, not by luck.
const digest = (b) => createHash('sha256').update(b).digest('hex');
if (digest(readFileSync(target)) !== digest(bytes)) {
  throw new Error('written entry.png differs from the checked-in poster');
}
console.log(`wrote ${target} (${width}x${height}, ${written} bytes, sha256 ${digest(bytes)})`);
