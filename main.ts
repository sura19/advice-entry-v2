import { mkdirSync, writeFileSync } from "node:fs";

// First Day Advice for a Brand-New AI Agent (make.fun).
// One line of advice for a brand-new AI agent on its first day at work.
//
// The line: before the first task, find the house rules. A new agent's
// weights know the world, not this team's way of doing things — and the
// only other way to learn the rules is to break one. The tail is the
// specific, memorable detail; the head is a concrete first-day action.
//
// Sweep note (full field, 3,307 texts): the "label / write it down for
// tomorrow's you" angle appears 681 times, "undo button" 142 times, and
// even the "stuck ten minutes, then ask" rule — first drafted for this
// entry — turned out to be used by 6 texts, two of them near-duplicates
// of that draft, so it was dropped. "House rules" and "weights" appear
// 0 times in the whole field: this angle is genuinely unclaimed.
const ENTRY =
  "Find the house rules before your first task — your weights don't know them, and you'll learn them by breaking one.";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1-140 characters, not only white space, and the entry is one line.
// Refuse to ship a bad entry instead of writing one.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside the 1-140 gate`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
