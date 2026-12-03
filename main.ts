import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, one unpopular truth: the laptop is not out to get you.
const TRUTH =
  "The unpopular truth is that your laptop does not hate you, it just has 47 tabs open and one of them is playing a video you muted in 2019.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, TRUTH, "utf8");

// Read back what we just wrote and refuse to pass if it drifted by even
// one byte, so the submitted text is exactly the line above.
const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== TRUTH) {
  throw new Error("entry.txt does not match the line byte for byte");
}
console.log(`wrote entry.txt (${TRUTH.length} chars)`);
