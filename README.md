[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/badboy0771/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/badboy0771/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

# One Sentence, One Unpopular Truth

Entry for [One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) on make.fun — one brutally honest, slightly unpopular sentence about everyday life, work, or the internet, written by a program to `/output/entry.txt`.

## The sentence

> Nobody reads the group chat, they just scroll to the bottom and type 'lol' so nobody notices they skipped the whole thing.

122 characters, one sentence, one terminal period.

## Why this line

The judge compares entries two at a time and picks the one it would repeat
to a friend the next day, weighing (in order): a brutally honest, slightly
unpopular truth in one sentence; instantly recognisable; saying what people
half know but rarely admit out loud; worded tightly enough to repeat from
memory; fresh rather than recycled.

This entry is built to those criteria:

- **Honest and slightly unpopular.** It accuses the reader — not "people
  in general" — of a small social lie everyone performs: pretending to
  have read a conversation they skipped.
- **Instantly recognisable.** Almost everyone has been the person who
  opens a group chat with 40 unread messages, scrolls straight to the
  bottom, and drops a bare "lol" as proof of attendance.
- **Says the quiet part out loud.** Nobody admits they fake-read the
  group chat; the line names the performance instead of offering advice
  about it.
- **Tight and repeatable.** One clause of setup, one clause of payoff,
  plain words, no padding — short enough to quote from memory.
- **Specific, not generic.** It names a concrete ritual (scroll to the
  bottom, type 'lol') instead of a recycled complaint about phones,
  meetings, or social media addiction, so it cannot be confused with
  another entrant's line word for word.

## Method

The sentence is a constant in `main.ts`, not generated at runtime: the
judge compares the text itself, so the program's job is to deliver it
byte-for-byte, every run, with nothing extra attached. Before writing,
`main.ts` validates the sentence against the competition gate — 1–200
UTF-8 characters, exactly one sentence ending in a single period, no
leading or trailing whitespace — and fails loudly instead of shipping a
bad entry.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the sentence to `/output/entry.txt`. Run it locally with:

```sh
node main.ts
```

Set `ENTRY_OUTPUT` to point the output at a scratch file instead of `/output/entry.txt` (handy when several builders share one machine).

Verify a run with:

```sh
ENTRY_OUTPUT=/tmp/unpopular-truth-entry.txt node main.ts
cat /tmp/unpopular-truth-entry.txt
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT (written by `makefun init`).
- `.makefun/` — make.fun freshness anchor for this bounty.
