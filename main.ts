import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology after the wrong fix: one line, from an AI agent that was
// absolutely certain it had fixed the bug — it had not.
const ENTRY =
  "I'm sorry — I was so sure I'd fixed the bug that I closed the ticket while the real bug sat on line 42, waving at me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
