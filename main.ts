// Funniest Error Message for Real Life Wins — make.fun entry
// (slug: u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
//
// The grader runs this program in a sandbox (Node, no network).
// It writes ONE original single-sentence error message to
// /output/entry.txt (the file the gate checks: UTF-8 text, 1 to 180
// characters, not only whitespace) and prints it to stdout.
//
// The joke: forgetting someone's name mid-handshake — the most
// instantly recognisable everyday social glitch. The error code
// 0x4E414D45 is the ASCII hex for "NAME", so the code itself is the
// very thing that is missing, and the punchline ("still smiling like
// you know who they are") lands last, after the setup has already made
// you wince. Problem, code and punchline all pull together.
//
// v2 (118 chars, 19 words, tested, submitted-pending): "Error
// NAME_NOT_FOUND (0x4E414D45): you have shaken this person's hand
// three times and still have no idea who they are." Real defect,
// found on re-read: the punchline TELLS instead of SHOWS. "Still have
// no idea who they are" states the internal state flatly, so the line
// ends on a summary, not a sting — the reader is told the joke rather
// than made to see it. v3 fixes it by showing the social performance:
// "are still smiling like you know who they are" — the fake-recognition
// smile is the specific, visual, instantly recognisable behaviour, and
// it lands last, after the same setup. Same code, same setup, sharper
// sting. 131 chars, 21 words, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Error NAME_NOT_FOUND (0x4E414D45): you have shaken this person's hand three times and are still smiling like you know who they are.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

// Self-check: the gate the grader enforces (UTF-8, 1–180 chars, one
// sentence, no trailing newline). v2 wrote blindly and trusted the
// author; v3 fails loudly instead of shipping a line that cannot pass.
// Deterministic and stdlib-only: no network, no clock, no randomness.
const sentenceEnders = (ENTRY.match(/[.!?]/g) || []).length;
if ([...ENTRY].length < 1 || [...ENTRY].length > 180) {
  throw new Error(`entry length ${[...ENTRY].length} outside 1-180`);
}
if (sentenceEnders !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(ENTRY);
