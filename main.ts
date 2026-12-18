// Self-Incriminating Bug Lines: The Long Comedy Jam
//
// The line:
//   Photos app won't un-delete my 400 wedding photos just because I
//   deleted them to prove the trash button works
//
// Self-review against the brief:
// - On-subject / self-incriminating: it reads as a bug-report subject line
//   ("Photos app won't un-delete..."), and the reporter plainly caused the
//   whole problem — nobody made them delete anything; they did it as a demo.
// - Funny on first read, general audience: no tech knowledge needed. Wedding
//   photos are the one thing everyone knows you must never delete, which
//   makes the reporter's casual motive land instantly.
// - Specific, not stock: "400 wedding photos" and "to prove the trash
//   button works" are concrete details, not a generic computer joke. The
//   indignant "just because" frames the app as unreasonable for obeying.
// - Craft / punchline placement: the turn is saved for the last words —
//   "to prove the trash button works" reveals the motive only at the end,
//   so the line reads in one breath and lands on its silliest fact.
//
// Revision note:
//   First draft: "The photos app is refusing to restore all 400 of my
//   wedding photos even though I only deleted them this morning because I
//   wanted to show my brother that the trash button really works."
//   Tightened by cutting the setup ("this morning", "my brother", "really"),
//   swapping "refusing to restore" for the blunter "won't un-delete", and
//   letting "just because I deleted them" carry the self-incrimination so
//   the final clause is pure punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Photos app won't un-delete my 400 wedding photos just because I deleted them to prove the trash button works";

// Gate: single line, 1-200 characters, clean spacing (no leading/trailing
// whitespace, no double spaces or tabs sneaking into the final text).
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading/trailing whitespace");
}
if (/ {2,}|\t/.test(line)) {
  throw new Error("entry must use single spaces between words");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(`chars: ${line.length}`);
console.log(`words: ${line.split(/\s+/).length}`);
console.log(`line: ${line}`);
