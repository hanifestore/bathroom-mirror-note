// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31
//
// Brief checklist (judge order): (1) a real note someone would stick
// on a bathroom mirror for their kid, partner or friend to find in
// the morning, (2) funny on the first read, warm or dry, no meanness
// and no straining, (3) warm and human — an ordinary day feels cared
// for, (4) a voice specific enough to belong to someone, not a
// generic template, (5) readable at a glance, one line, nothing to
// unpack. Gate: UTF-8 text of 1-140 characters in /output/entry.txt,
// not only whitespace. Blind rounds: leaderboard metrics withheld,
// so no top-10 reference was available (recorded per pipeline rules).
//
// Machine (makefun-winning-patterns §1.12, adapting §1.77 Fridge
// Note to this brief): the note as a real household artifact —
// greeting by name, two small caring actions already done this
// morning, one dry turn, a signature. Not the fridge-note confession
// machine: this brief wants warmth first, so the turn is permission
// granted, not a violation owned up to. One scene, one named kid,
// one object with a fate (the dinosaur pajamas get to stay).
//
// QA §1.13 (happened vs assembled):
// (a) Retellable tomorrow without rereading? Yes — mom loads the
//     toothbrush, lines up the shoes, and lets the dinosaur pajamas
//     stay for the day.
// (b) One object/name only in this line? The dinosaur pajamas.
// (c) Last clause a new fact, not an echo? Yes — the pajamas ruling
//     is new information the logistics setup does not contain.
// §6 deliberate deviation: no number and no reversal-ending; the
// warmth is carried by actions done, and the structure (greeting /
// logistics / ruling / signature) differs from our recent one-liners.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision note: the first draft ended on a flat "Love, Mom" after a
// logistics list. The mirror itself now hands down the pajamas
// ruling — the note is stuck on it, after all — and Mom's deadpan
// "I asked it twice" is the dry turn and the warmth in one breath:
// she negotiated, for him, before he even woke up.
const LINE =
  "Leo — toothpaste's on, shoes by the door. The mirror says the dinosaur pajamas can stay on today; I asked it twice. — Mom";

const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`line is ${length} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to ${outPath}`);
