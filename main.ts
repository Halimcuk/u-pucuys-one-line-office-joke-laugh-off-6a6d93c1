// One-line office joke entry for the make.fun "One-Line Office Joke Laugh-Off" bounty.
// Writes exactly one joke line to entry.txt inside $OUTPUT_DIR (default /output).
// Deterministic: the same line every run, no network, no file reads, no randomness.
// Joke angle: reply-all as a performance, punchline at the end.
// Note: no trailing newline, so the file holds exactly one line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The fastest way to look productive is to reply all to an email nobody read with a summary nobody asked for.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
