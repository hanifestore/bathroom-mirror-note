# Bathroom Mirror Note

[![The Funniest One-Line Note You'd Stick on a Bathroom Mirror](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/hanifestore/bathroom-mirror-note/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/hanifestore/bathroom-mirror-note/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

Entry for the make.fun bounty [The Funniest One-Line Note You'd
Stick on a Bathroom Mirror](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
on [make.fun](https://make.fun).

> Leo — toothpaste's on, shoes by the door. The mirror says the
> dinosaur pajamas can stay on today; I asked it twice. — Mom

A real morning note, not an affirmation poster: two small things
already done for Leo before he wakes, then the ruling that matters
to him — handed down by the mirror the note is stuck on, with Mom
deadpanning that she negotiated on his behalf.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–140 characters, a single line, no
links. It then reads the file back and verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
