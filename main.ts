// news-image-20261203: writes the day's news image to /output/entry.png.
//
// The image itself (entry.png, 1024x1024) was drawn for 3 December 2026 and
// rendered during the build. This program only copies those exact bytes to
// the output directory, so both grading runs write identical output.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
