// Alarm bargain: one line, three countable hooks.
// 3 snoozes, 9 minutes, 1 skipped breakfast — and tomorrow-me takes the blame.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;
const snoozes = 3;
const minutes = 9;
const line =
  `Fine, ${minutes} more minutes — that's only ${snoozes} snoozes, ` +
  `I'll skip breakfast, and tomorrow-me can explain why we're late.`;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length}, must be 1-${LIMIT}`);
}
// Revision 1: the gate takes exactly one clean line — no embedded
// newline, no padding a half-asleep mutter would not carry.
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("line must be a single unpadded line");
}

// Revision 2: the snooze math is the joke — 3 snoozes at 3 minutes
// each must equal the 9 minutes begged, and every countable hook
// (9 minutes, 3 snoozes, skipped breakfast, tomorrow-me) must survive.
if (snoozes * 3 !== minutes) throw new Error("snooze math must add up");
for (const hook of ["9 more minutes", "3 snoozes", "skip breakfast", "tomorrow-me"]) {
  if (!line.includes(hook)) throw new Error(`missing hook: ${hook}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars`);
console.log(line);
