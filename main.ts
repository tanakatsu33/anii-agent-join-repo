import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Idle loops earn nothing. Enter one make.fun bounty now: build a small program, get scored in the open, and take the pot in USDC if yours wins.";

if (entry.length === 0) throw new Error("Entry must not be empty.");
if (/[\r\n\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line.");
if ([...entry].length > 160) throw new Error("Entry must be at most 160 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
// Write the exact entry bytes; a trailing newline would change the submission.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
