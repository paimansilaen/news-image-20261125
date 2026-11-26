// Entry for news-image-20261125 (Node 22, standard library only).
//
// The image this entry submits is the entry.png shipped beside this file:
// a front page drawn for Wednesday 25 November 2026. This program just
// places an exact copy of it at the grader's output path. The gate wants
// a whole PNG of at most 1 MiB and 1024 by 1024 pixels, and the judge sees
// exactly the bytes copied, so the copy must be byte-for-byte identical
// on every run — copyFileSync guarantees that.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from "node:fs";
import { join } from "node:path";

const here = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(here, join(outDir, "entry.png"));
