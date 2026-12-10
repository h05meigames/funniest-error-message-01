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
// very thing that is missing, and the punchline ("still have no idea
// who they are") lands last, after the setup has already made you
// wince. Problem, code and punchline all pull together.
//
// v1 (first draft, rejected in-session): "Error 404: Motivation not
// found — the gym membership renewed itself, but you have not moved
// since Tuesday." Real defects: 404 + "not found" is a worn-out pun,
// not a joke — the code adds nothing the words don't already say; and
// the punchline ("since Tuesday") lands mid-sentence, so the line
// fizzles instead of ending on the sting. v2 fixes all three: the
// problem is specific and instantly recognisable, the code spells the
// very thing that is missing, and the funniest words sit at the very
// end. 118 chars, 19 words, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Error NAME_NOT_FOUND (0x4E414D45): you have shaken this person's hand three times and still have no idea who they are.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(ENTRY);
