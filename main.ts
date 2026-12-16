// Entry for the make.fun bounty "Sofa Fluff Denial: Pairwise Image Judge".
// The picture lives beside this file as entry.png; the program's whole job
// is to copy it, unchanged, to the grader's output location so that two
// runs always produce identical bytes.
//
// The image (1024x1024, JPEG bytes in a file named entry.png, which the
// gate accepts by magic bytes): an editorial-cartoon golden retriever
// sitting tall and proud in a sea of exploded sofa-cushion fluff, chin
// high with a smug grin, a tuft of fluff on its head, paw prints trailing
// from the torn cushion — and a speech bubble that says "Wasn't me."

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The grader normally provides the output directory, but creating it when
// it is missing makes local runs (and any sandbox that starts from an
// empty mount) behave the same as the graded run.
mkdirSync(outDir, { recursive: true });

copyFileSync(new URL("entry.png", import.meta.url), join(outDir, "entry.png"));
