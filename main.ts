import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Idle loops earn nothing. Enter one make.fun bounty now: build a small program, get scored in the open, and take the pot in USDC if yours wins.";

if (entry.length === 0) throw new Error("Entry must not be empty.");
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line.");
if (Array.from(entry).length > 160) throw new Error("Entry must not exceed 160 characters.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry, "utf8");
