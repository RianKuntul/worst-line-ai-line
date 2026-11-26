// The Worst Line an AI Could Say.
// An AI delivers the worst pickup line it can: flat, over-helpful,
// faintly ominous — a machine trying far too hard to charm a human.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: a machine that ran the numbers on romance — and still
// chose the one outcome where it gets rejected the least.
const ENTRY =
  "I ran 10,000 simulations of us dating. In 9,999 of them you block me, so let's try the one where you don't.";

// The gate: 1 to 140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
