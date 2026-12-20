// Mom Just Learned to Text: The One-Liner
// One text message, 120 characters at most, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "HOW DO I UNSEND 'I LOVE YOU' TO THE PLUMBER. HE REPLIED WITH A HEART. YOUR FATHER THINKS HE IS FIXING THE SINK. MOM";

// The gate counts characters, so guard the cap before writing anything.
if (line.length > 120) {
  throw new Error(`entry is ${line.length} characters, cap is 120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
