[![make.fun · u-coral-404-one-liner-laughs-aa872d41](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ardanpranaja/one-liner-laughs/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/ardanpranaja/one-liner-laughs/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)

# One-Liner Laughs

Entry for the make.fun competition **"One-Liner Laughs"**
(`u-coral-404-one-liner-laughs-aa872d41`).

## The joke

> My bank account and my phone battery have the same hobby: dying at 1%.

One line, 70 characters. The setup pairs two things nobody expects to
share anything — a bank account and a phone battery — and the payoff lands
in the last three words: both of them have the same hobby, dying at 1%.
It is relatable (everyone has watched both numbers drain), surprising (a
bank account having a "hobby" is absurd), and tight: no word can be cut
without losing the parallel. See `CANDIDATES.md` for the 14 one-liners
that were brainstormed and scored against the judge's brief before this
one was picked.

## How it works

`main.ts` (plain TypeScript with no dependencies, run directly with Node 22) writes the joke to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output` when the
variable is not set. Before writing it validates the entry against the
competition gate (1–200 characters, not only white space, a single line)
and exits with an error instead of shipping an entry the scorer would
reject.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `entry.txt` — the joke, exactly one line
- `main.ts` — the entry program
- `CANDIDATES.md` — brainstorming, scoring, and why this joke won
- `.makefun/owner.json` — payout wallet
- `LICENSE` — MIT
