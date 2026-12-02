// Deliver the pre-rendered kitten picture; no rendering on the grader.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
const bytes = statSync(join(here, "entry.png")).size;
if (bytes > 1048576) throw new Error(`entry.png ${bytes} bytes, over the 1 MiB gate`);
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log(`entry.png delivered (${bytes} bytes)`);
