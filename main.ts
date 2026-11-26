// Entry for news-image-20261125 (Node 22, standard library only).
//
// The image this entry submits is the entry.png shipped beside this file:
// a front page drawn for Wednesday 25 November 2026. This program just
// places an exact copy of it at the grader's output path. The gate wants
// a whole PNG of at most 1 MiB and 1024 by 1024 pixels, and the judge sees
// exactly the bytes copied, so the copy must be byte-for-byte identical
// on every run — copyFileSync guarantees that.
//
// Before copying, the shipped image is validated against the gate:
// it must exist, be at most 1 MiB, carry a real PNG signature, and be
// exactly 1024 by 1024 pixels (read from the IHDR chunk). A bad image
// fails loudly here instead of shipping a rejected file.
//
// Local check:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the shipped image against the gate before copying anything.
if (!existsSync(here)) {
  throw new Error(`entry.png not found at ${here.pathname}`);
}
const size = statSync(here).size;
if (size > MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}
const bytes = readFileSync(here);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png does not start with a PNG signature");
}
if (bytes.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk where one is expected");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}

// Create the output directory ourselves so callers need no mkdir -p.
mkdirSync(outDir, { recursive: true });
copyFileSync(here, join(outDir, "entry.png"));
