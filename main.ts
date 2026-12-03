import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, one unpopular truth: the laptop is not out to get you.
const TRUTH =
  "The unpopular truth is that your laptop does not hate you, it just has 47 tabs open and one of them is playing a video you muted in 2019.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TRUTH, "utf8");
console.log(`wrote entry.txt (${TRUTH.length} chars)`);
